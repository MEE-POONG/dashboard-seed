import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.53.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
)

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser(
      req.headers.get('authorization')?.replace('Bearer ', '') ?? ''
    );

    if (authError || !user) {
      console.error('Authentication error:', authError);
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check if user is admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      console.error('User is not admin:', user.id);
      return new Response(
        JSON.stringify({ error: 'Forbidden - Admin access required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Starting demo data reset...');

    // Delete demo data in order (to respect foreign key constraints)
    const deletions = [
      { table: 'orders', condition: 'is_demo_data = true' },
      { table: 'auctions', condition: 'is_demo_data = true' },
      { table: 'products', condition: 'is_demo_data = true' },
      { table: 'reviews', condition: 'product_id IN (SELECT id FROM products WHERE is_demo_data = true)' },
      { table: 'user_trophies', condition: 'user_id IN (SELECT user_id FROM profiles WHERE bio LIKE \'%Demo User%\')' },
      { table: 'guild_members', condition: 'user_id IN (SELECT user_id FROM profiles WHERE bio LIKE \'%Demo User%\')' },
      { table: 'profiles', condition: 'bio LIKE \'%Demo User%\'' },
    ];

    const deletedCounts = {};

    for (const deletion of deletions) {
      try {
        const { data, error } = await supabase
          .from(deletion.table)
          .delete()
          .or(deletion.condition);

        if (error) {
          console.error(`Error deleting from ${deletion.table}:`, error);
        } else {
          const count = Array.isArray(data) ? data.length : 0;
          deletedCounts[deletion.table] = count;
          console.log(`Deleted ${count} records from ${deletion.table}`);
        }
      } catch (err) {
        console.error(`Exception deleting from ${deletion.table}:`, err);
        // Continue with other deletions even if one fails
      }
    }

    // Update demo settings to record reset time
    const { error: settingsError } = await supabase
      .from('demo_settings')
      .update({ 
        setting_value: JSON.stringify(new Date().toISOString())
      })
      .eq('setting_key', 'demo_data_last_reset');

    if (settingsError) {
      console.error('Error updating demo settings:', settingsError);
    }

    console.log('Demo data reset completed successfully');

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Demo data reset completed',
        deletedCounts,
        resetAt: new Date().toISOString()
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in reset-demo-data function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});