import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, Package, Gavel, Eye, ShoppingCart } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { supabase } from '@/integrations/supabase/client';

interface SellerAnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  activeAuctions: number;
  revenueGrowth: number;
  ordersGrowth: number;
  conversionRate: number;
  averageOrderValue: number;
}

const SellerAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState<SellerAnalyticsData>({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    activeAuctions: 0,
    revenueGrowth: 0,
    ordersGrowth: 0,
    conversionRate: 0,
    averageOrderValue: 0
  });
  const [loading, setLoading] = useState(true);

  // Mock data for charts - in production, fetch from database based on seller ID
  const salesOverTime = [
    { name: 'Jan', revenue: 12000, orders: 45, views: 1200 },
    { name: 'Feb', revenue: 15000, orders: 52, views: 1350 },
    { name: 'Mar', revenue: 18000, orders: 63, views: 1500 },
    { name: 'Apr', revenue: 22000, orders: 71, views: 1750 },
    { name: 'May', revenue: 25000, orders: 89, views: 2100 },
    { name: 'Jun', revenue: 28000, orders: 95, views: 2300 },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', sales: 45, revenue: 11250, views: 890 },
    { name: 'Smart Watch', sales: 32, revenue: 9600, views: 670 },
    { name: 'Bluetooth Speaker', sales: 28, revenue: 7000, views: 560 },
    { name: 'Phone Case', sales: 67, revenue: 6700, views: 1200 },
    { name: 'Laptop Stand', sales: 23, revenue: 5750, views: 450 },
  ];

  const auctionPerformance = [
    { name: 'Won', value: 85, color: 'hsl(var(--chart-1))' },
    { name: 'Failed', value: 15, color: 'hsl(var(--chart-2))' },
  ];

  const productCategories = [
    { name: 'Electronics', value: 40, revenue: 16800, color: 'hsl(var(--chart-1))' },
    { name: 'Accessories', value: 30, revenue: 8400, color: 'hsl(var(--chart-2))' },
    { name: 'Home & Office', value: 20, revenue: 5600, color: 'hsl(var(--chart-3))' },
    { name: 'Fashion', value: 10, revenue: 2800, color: 'hsl(var(--chart-4))' },
  ];

  useEffect(() => {
    fetchSellerAnalytics();
  }, []);

  const fetchSellerAnalytics = async () => {
    try {
      // In a real implementation, you would fetch actual data from your database
      // filtered by the current seller's ID
      setAnalyticsData({
        totalRevenue: 33600,
        totalOrders: 315,
        totalProducts: 42,
        activeAuctions: 8,
        revenueGrowth: 15.8,
        ordersGrowth: 12.3,
        conversionRate: 3.2,
        averageOrderValue: 106.67
      });
    } catch (error) {
      console.error('Error fetching seller analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${analyticsData.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +{analyticsData.revenueGrowth}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.totalOrders}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +{analyticsData.ordersGrowth}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products Listed</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Active listings in marketplace
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${analyticsData.averageOrderValue}</div>
            <p className="text-xs text-muted-foreground">
              {analyticsData.conversionRate}% conversion rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sales">Sales Performance</TabsTrigger>
          <TabsTrigger value="products">Product Analytics</TabsTrigger>
          <TabsTrigger value="auctions">Auction Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Orders Over Time</CardTitle>
                <CardDescription>Your monthly sales performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesOverTime}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="name" className="text-muted-foreground" />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value, name) => [
                        name === 'revenue' ? `$${value.toLocaleString()}` : value,
                        name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Views'
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.2} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="orders" 
                      stroke="hsl(var(--chart-2))" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Category</CardTitle>
                <CardDescription>Distribution of revenue across your product categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={productCategories}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="hsl(var(--primary))"
                      dataKey="value"
                    >
                      {productCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `$${props.payload.revenue.toLocaleString()}`,
                        'Revenue'
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Your best selling products by sales volume and revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={topProducts}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-muted-foreground" angle={-45} textAnchor="end" height={100} />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value, name) => [
                      name === 'revenue' ? `$${value.toLocaleString()}` : value,
                      name === 'revenue' ? 'Revenue' : name === 'sales' ? 'Units Sold' : 'Views'
                    ]}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" />
                  <Bar dataKey="views" fill="hsl(var(--chart-2))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auctions" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Auction Success Rate</CardTitle>
                <CardDescription>Percentage of successful vs failed auctions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={auctionPerformance}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="hsl(var(--primary))"
                      dataKey="value"
                    >
                      {auctionPerformance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Rate']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Auction Insights</CardTitle>
                <CardDescription>Key metrics for your auction performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Active Auctions</span>
                    <Badge variant="secondary">{analyticsData.activeAuctions}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Average Duration</span>
                    <Badge variant="secondary">5.8 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Average Starting Bid</span>
                    <Badge variant="secondary">$89</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Average Final Price</span>
                    <Badge variant="secondary">$156</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Total Auctions This Month</span>
                    <Badge variant="secondary">12</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Success Rate</span>
                    <Badge variant="default" className="bg-green-100 text-green-800">85%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SellerAnalytics;