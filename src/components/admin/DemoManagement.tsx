import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { RefreshCw, Database, Package, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react';

export function DemoManagement() {
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [seedLoading, setSeedLoading] = useState(false);
  const [fakeTraffic, setFakeTraffic] = useState(false);
  const [fakeOrders, setFakeOrders] = useState(false);
  const [seedConfig, setSeedConfig] = useState({
    products: 20,
    auctions: 10
  });
  const { toast } = useToast();

  const handleResetData = async () => {
    setResetLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('reset-demo-data');
      
      if (error) throw error;
      
      toast({
        title: "Demo data reset successful",
        description: `Deleted demo records. Reset completed at ${new Date().toLocaleString()}`,
      });
    } catch (error) {
      console.error('Error resetting demo data:', error);
      toast({
        title: "Reset failed",
        description: "Failed to reset demo data. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setResetLoading(false);
    }
  };

  const handleSeedData = async () => {
    setSeedLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('seed-demo-data', {
        body: { config: seedConfig }
      });
      
      if (error) throw error;
      
      toast({
        title: "Demo data seeded successfully",
        description: `Created ${data.created.products} products and ${data.created.auctions} auctions`,
      });
    } catch (error) {
      console.error('Error seeding demo data:', error);
      toast({
        title: "Seeding failed",
        description: "Failed to seed demo data. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setSeedLoading(false);
    }
  };

  const handleToggleFakeTraffic = async (enabled: boolean) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('toggle-fake-traffic', {
        body: { 
          action: enabled ? 'enable' : 'disable',
          type: 'traffic'
        }
      });
      
      if (error) throw error;
      
      setFakeTraffic(enabled);
      toast({
        title: `Fake traffic ${enabled ? 'enabled' : 'disabled'}`,
        description: data.message,
      });
    } catch (error) {
      console.error('Error toggling fake traffic:', error);
      toast({
        title: "Toggle failed",
        description: "Failed to toggle fake traffic. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFakeOrders = async (enabled: boolean) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('toggle-fake-traffic', {
        body: { 
          action: enabled ? 'enable' : 'disable',
          type: 'orders'
        }
      });
      
      if (error) throw error;
      
      setFakeOrders(enabled);
      toast({
        title: `Fake orders ${enabled ? 'enabled' : 'disabled'}`,
        description: data.message,
      });
    } catch (error) {
      console.error('Error toggling fake orders:', error);
      toast({
        title: "Toggle failed",
        description: "Failed to toggle fake orders. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Demo Management</h2>
          <p className="text-muted-foreground">
            Manage demo data and simulation features for demonstrations
          </p>
        </div>
        <Badge variant="outline" className="text-warning">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Admin Only
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Data Management
            </CardTitle>
            <CardDescription>
              Reset or seed demo data for testing and demonstrations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="destructive" 
                  disabled={resetLoading}
                  className="w-full"
                >
                  {resetLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                  Reset All Demo Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset Demo Data</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all demo products, auctions, orders, and related data. 
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleResetData}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Reset Data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="products">Products</Label>
                  <Input
                    id="products"
                    type="number"
                    min="1"
                    max="100"
                    value={seedConfig.products}
                    onChange={(e) => setSeedConfig(prev => ({ 
                      ...prev, 
                      products: parseInt(e.target.value) || 20 
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="auctions">Auctions</Label>
                  <Input
                    id="auctions"
                    type="number"
                    min="1"
                    max="50"
                    value={seedConfig.auctions}
                    onChange={(e) => setSeedConfig(prev => ({ 
                      ...prev, 
                      auctions: parseInt(e.target.value) || 10 
                    }))}
                  />
                </div>
              </div>

              <Button 
                onClick={handleSeedData}
                disabled={seedLoading}
                className="w-full"
                variant="outline"
              >
                {seedLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                <Package className="w-4 h-4 mr-2" />
                Seed Demo Data
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Simulation Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Demo Simulation
            </CardTitle>
            <CardDescription>
              Enable fake traffic and orders for realistic demonstrations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="fake-traffic">Fake Traffic</Label>
                <p className="text-sm text-muted-foreground">
                  Simulate user activity and page views
                </p>
              </div>
              <Switch
                id="fake-traffic"
                checked={fakeTraffic}
                onCheckedChange={handleToggleFakeTraffic}
                disabled={loading}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="fake-orders">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Fake Orders
                  </div>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Generate sample orders and transactions
                </p>
              </div>
              <Switch
                id="fake-orders"
                checked={fakeOrders}
                onCheckedChange={handleToggleFakeOrders}
                disabled={loading}
              />
            </div>

            {(fakeTraffic || fakeOrders) && (
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">
                  Simulation features are active. These create fake data for demonstration purposes.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <Badge variant="outline">1</Badge>
              <div>
                <strong>Reset Data:</strong> Use before major demos to ensure clean state. 
                This removes all demo-marked content.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline">2</Badge>
              <div>
                <strong>Seed Data:</strong> Create sample products and auctions with realistic data. 
                Adjust quantities based on demo needs.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline">3</Badge>
              <div>
                <strong>Simulation:</strong> Enable fake traffic/orders to show active platform usage. 
                Remember to disable after demos.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}