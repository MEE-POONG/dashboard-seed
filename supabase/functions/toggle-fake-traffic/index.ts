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

    const { action, type } = await req.json();
    const isEnable = action === 'enable';
    const settingKey = type === 'traffic' ? 'fake_traffic_enabled' : 'fake_orders_enabled';

    console.log(`${isEnable ? 'Enabling' : 'Disabling'} ${type === 'traffic' ? 'fake traffic' : 'fake orders'}`);

    // Update the setting
    const { error: updateError } = await supabase
      .from('demo_settings')
      .update({ 
        setting_value: JSON.stringify(isEnable),
        updated_at: new Date().toISOString()
      })
      .eq('setting_key', settingKey);

    if (updateError) {
      console.error('Error updating setting:', updateError);
      throw new Error(`Failed to update setting: ${updateError.message}`);
    }

    // If enabling fake orders, create some sample orders
    if (isEnable && type === 'orders') {
      console.log('Creating sample fake orders...');
      
      // Get some products to create orders for
      const { data: products } = await supabase
        .from('products')
        .select('id, price')
        .limit(10);

      if (products && products.length > 0) {
        const fakeOrders = [];
        for (let i = 0; i < 5; i++) {
          const product = products[Math.floor(Math.random() * products.length)];
          const order = {
            user_id: user.id, // Use admin as buyer for demo
            product_id: product.id,
            total_amount: product.price,
            status: ['pending', 'completed', 'shipped'][Math.floor(Math.random() * 3)],
            is_demo_data: true,
          };
          fakeOrders.push(order);
        }

        const { error: ordersError } = await supabase
          .from('orders')
          .insert(fakeOrders);

        if (ordersError) {
          console.error('Error creating fake orders:', ordersError);
        } else {
          console.log(`Created ${fakeOrders.length} fake orders`);
        }
      }
    }

    console.log(`Successfully ${isEnable ? 'enabled' : 'disabled'} ${type === 'traffic' ? 'fake traffic' : 'fake orders'}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `${type === 'traffic' ? 'Fake traffic' : 'Fake orders'} ${isEnable ? 'enabled' : 'disabled'}`,
        setting: settingKey,
        value: isEnable,
        updatedAt: new Date().toISOString()
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in toggle-fake-traffic function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});