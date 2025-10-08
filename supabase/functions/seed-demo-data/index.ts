import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.53.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
)

// Sample data for seeding
const sampleProducts = [
  { name: 'Vintage Camera', description: 'A beautiful vintage camera from the 1950s', price: 299.99, category: 'Photography' },
  { name: 'Antique Watch', description: 'Elegant gold-plated watch with mechanical movement', price: 899.99, category: 'Jewelry' },
  { name: 'Art Painting', description: 'Original oil painting by local artist', price: 450.00, category: 'Art' },
  { name: 'Classic Guitar', description: 'Handcrafted acoustic guitar with rosewood back', price: 1299.99, category: 'Music' },
  { name: 'Designer Handbag', description: 'Luxury leather handbag in excellent condition', price: 599.99, category: 'Fashion' },
  { name: 'Gaming Console', description: 'Latest gaming console with controllers', price: 499.99, category: 'Electronics' },
  { name: 'Collectible Comic', description: 'Rare first edition comic book', price: 199.99, category: 'Collectibles' },
  { name: 'Sports Memorabilia', description: 'Signed basketball from championship game', price: 349.99, category: 'Sports' },
  { name: 'Home Decor', description: 'Modern sculpture for home decoration', price: 125.00, category: 'Home' },
  { name: 'Jewelry Set', description: 'Sterling silver necklace and earring set', price: 199.99, category: 'Jewelry' },
];

const categories = ['Photography', 'Jewelry', 'Art', 'Music', 'Fashion', 'Electronics', 'Collectibles', 'Sports', 'Home'];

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

    const { config } = await req.json();
    const productCount = config?.products || 20;
    const auctionCount = config?.auctions || 10;

    console.log(`Starting demo data seeding: ${productCount} products, ${auctionCount} auctions`);

    // Create demo products
    const products = [];
    for (let i = 0; i < productCount; i++) {
      const template = sampleProducts[i % sampleProducts.length];
      const product = {
        name: `${template.name} #${i + 1}`,
        description: template.description,
        price: Number((template.price * (0.8 + Math.random() * 0.4)).toFixed(2)),
        category: template.category,
        seller_id: user.id, // Use admin as seller for demo
        is_demo_data: true,
        image_url: `https://picsum.photos/400/300?random=${i}`,
      };
      products.push(product);
    }

    const { data: createdProducts, error: productsError } = await supabase
      .from('products')
      .insert(products)
      .select();

    if (productsError) {
      console.error('Error creating products:', productsError);
      throw new Error(`Failed to create products: ${productsError.message}`);
    }

    console.log(`Created ${createdProducts?.length || 0} demo products`);

    // Create demo auctions
    const auctions = [];
    for (let i = 0; i < Math.min(auctionCount, createdProducts?.length || 0); i++) {
      const product = createdProducts[i];
      const startingPrice = Number((product.price * 0.7).toFixed(2));
      const endTime = new Date();
      endTime.setHours(endTime.getHours() + Math.floor(Math.random() * 168)); // Random end time within a week

      const auction = {
        product_id: product.id,
        starting_price: startingPrice,
        current_price: startingPrice,
        minimum_bid_increment: Math.max(1.00, Number((startingPrice * 0.05).toFixed(2))),
        auction_end_time: endTime.toISOString(),
        is_active: true,
        is_demo_data: true,
        created_by: user.id,
      };
      auctions.push(auction);
    }

    const { data: createdAuctions, error: auctionsError } = await supabase
      .from('auctions')
      .insert(auctions)
      .select();

    if (auctionsError) {
      console.error('Error creating auctions:', auctionsError);
      throw new Error(`Failed to create auctions: ${auctionsError.message}`);
    }

    console.log(`Created ${createdAuctions?.length || 0} demo auctions`);

    // Update demo settings
    const { error: settingsError } = await supabase
      .from('demo_settings')
      .update({ 
        setting_value: JSON.stringify({
          products: productCount,
          auctions: auctionCount,
          lastSeeded: new Date().toISOString()
        })
      })
      .eq('setting_key', 'seed_data_config');

    if (settingsError) {
      console.error('Error updating demo settings:', settingsError);
    }

    console.log('Demo data seeding completed successfully');

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Demo data seeded successfully',
        created: {
          products: createdProducts?.length || 0,
          auctions: createdAuctions?.length || 0
        },
        seededAt: new Date().toISOString()
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in seed-demo-data function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});