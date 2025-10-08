-- Create demo settings table
CREATE TABLE public.demo_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  setting_key text NOT NULL UNIQUE,
  setting_value jsonb NOT NULL DEFAULT '{}',
  description text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.demo_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Admins can manage demo settings" 
ON public.demo_settings 
FOR ALL 
USING (get_current_user_role() = 'admin')
WITH CHECK (get_current_user_role() = 'admin');

-- Create trigger for updated_at
CREATE TRIGGER update_demo_settings_updated_at
  BEFORE UPDATE ON public.demo_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default demo settings
INSERT INTO public.demo_settings (setting_key, setting_value, description) VALUES
('fake_traffic_enabled', 'false', 'Enable fake traffic simulation for demo purposes'),
('fake_orders_enabled', 'false', 'Enable fake order generation for demo purposes'),
('demo_data_last_reset', 'null', 'Timestamp of last demo data reset'),
('seed_data_config', '{"products": 50, "auctions": 20, "users": 100}', 'Configuration for seeding test data');

-- Create products table for demo (if not exists)
CREATE TABLE IF NOT EXISTS public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text,
  price decimal(10,2),
  category text,
  seller_id uuid,
  image_url text,
  is_demo_data boolean DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- RLS Policies for products
CREATE POLICY "Products are viewable by everyone" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can create products" 
ON public.products 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own products" 
ON public.products 
FOR UPDATE 
USING (seller_id = auth.uid());

CREATE POLICY "Admins can manage all products" 
ON public.products 
FOR ALL 
USING (get_current_user_role() = 'admin');

-- Create auctions table for demo (if not exists)
CREATE TABLE IF NOT EXISTS public.auctions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  starting_price decimal(10,2) NOT NULL,
  current_price decimal(10,2) NOT NULL,
  minimum_bid_increment decimal(10,2) DEFAULT 1.00,
  auction_end_time timestamp with time zone NOT NULL,
  is_active boolean DEFAULT true,
  is_demo_data boolean DEFAULT false,
  created_by uuid,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on auctions
ALTER TABLE public.auctions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for auctions
CREATE POLICY "Auctions are viewable by everyone" 
ON public.auctions 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can create auctions" 
ON public.auctions 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own auctions" 
ON public.auctions 
FOR UPDATE 
USING (created_by = auth.uid());

CREATE POLICY "Admins can manage all auctions" 
ON public.auctions 
FOR ALL 
USING (get_current_user_role() = 'admin');

-- Create orders table for demo (if not exists)
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  product_id uuid REFERENCES public.products(id),
  total_amount decimal(10,2) NOT NULL,
  status text DEFAULT 'pending',
  is_demo_data boolean DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on orders
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for orders
CREATE POLICY "Users can view their own orders" 
ON public.orders 
FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Users can create their own orders" 
ON public.orders 
FOR INSERT 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all orders" 
ON public.orders 
FOR SELECT 
USING (get_current_user_role() = 'admin');

-- Add triggers for updated_at
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_auctions_updated_at
  BEFORE UPDATE ON public.auctions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();