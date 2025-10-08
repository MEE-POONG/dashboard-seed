import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { MoreHorizontal, Search, CheckCircle, XCircle, Eye, Trash2, Edit, Gavel, Clock, Trophy } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Product {
  id: string;
  name: string;
  seller: string;
  category: string;
  price: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  views: number;
  isAvailable: boolean;
}

interface Auction {
  id: string;
  title: string;
  seller: string;
  currentBid: number;
  startingBid: number;
  endTime: string;
  status: 'active' | 'ended' | 'cancelled';
  bidCount: number;
}

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    seller: 'TechStore',
    category: 'Electronics',
    price: 129.99,
    status: 'pending',
    createdAt: '2024-01-30',
    views: 245,
    isAvailable: true
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    seller: 'EcoFashion',
    category: 'Clothing',
    price: 24.99,
    status: 'approved',
    createdAt: '2024-01-29',
    views: 156,
    isAvailable: true
  },
  {
    id: '3',
    name: 'Suspicious Product',
    seller: 'BadSeller',
    category: 'Electronics',
    price: 999.99,
    status: 'rejected',
    createdAt: '2024-01-28',
    views: 12,
    isAvailable: false
  },
];

const mockAuctions: Auction[] = [
  {
    id: '1',
    title: 'Vintage Camera Collection',
    seller: 'PhotoCollector',
    currentBid: 450.00,
    startingBid: 100.00,
    endTime: '2024-02-05T15:30:00Z',
    status: 'active',
    bidCount: 23
  },
  {
    id: '2',
    title: 'Antique Furniture Set',
    seller: 'AntiqueDealer',
    currentBid: 1200.00,
    startingBid: 500.00,
    endTime: '2024-02-03T20:00:00Z',
    status: 'active',
    bidCount: 45
  },
  {
    id: '3',
    title: 'Sports Memorabilia',
    seller: 'SportsCollector',
    currentBid: 890.00,
    startingBid: 200.00,
    endTime: '2024-01-25T12:00:00Z',
    status: 'ended',
    bidCount: 67
  },
];

interface ProductAuctionManagementProps {
  onProductAction?: (productId: string, action: string) => void;
  onAuctionAction?: (auctionId: string, action: string) => void;
}

export const ProductAuctionManagement: React.FC<ProductAuctionManagementProps> = ({
  onProductAction,
  onAuctionAction
}) => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [auctions, setAuctions] = useState<Auction[]>(mockAuctions);
  const [productSearchTerm, setProductSearchTerm] = useState('');
  const [auctionSearchTerm, setAuctionSearchTerm] = useState('');
  const [productStatusFilter, setProductStatusFilter] = useState('all');
  const [auctionStatusFilter, setAuctionStatusFilter] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
                         product.seller.toLowerCase().includes(productSearchTerm.toLowerCase());
    const matchesStatus = productStatusFilter === 'all' || product.status === productStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredAuctions = auctions.filter(auction => {
    const matchesSearch = auction.title.toLowerCase().includes(auctionSearchTerm.toLowerCase()) ||
                         auction.seller.toLowerCase().includes(auctionSearchTerm.toLowerCase());
    const matchesStatus = auctionStatusFilter === 'all' || auction.status === auctionStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleProductAction = (productId: string, action: string) => {
    setProducts(prevProducts => 
      prevProducts.map(product => {
        if (product.id === productId) {
          switch (action) {
            case 'approve':
              return { ...product, status: 'approved' as const };
            case 'reject':
              return { ...product, status: 'rejected' as const };
            default:
              return product;
          }
        }
        return product;
      })
    );
    onProductAction?.(productId, action);
  };

  const handleAuctionAction = (auctionId: string, action: string) => {
    setAuctions(prevAuctions => 
      prevAuctions.map(auction => {
        if (auction.id === auctionId) {
          switch (action) {
            case 'end':
              return { ...auction, status: 'ended' as const };
            case 'cancel':
              return { ...auction, status: 'cancelled' as const };
            default:
              return auction;
          }
        }
        return auction;
      })
    );
    onAuctionAction?.(auctionId, action);
  };

  const getProductStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
    }
  };

  const getAuctionStatusBadge = (status: Auction['status']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'ended':
        return <Badge className="bg-gray-100 text-gray-800">Ended</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
    }
  };

  const getTimeRemaining = (endTime: string) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Product & Auction Management</h2>
        <p className="text-muted-foreground">Manage products and auctions across the platform</p>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="auctions">Auctions</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-6">
          {/* Product Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Product Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={productSearchTerm}
                    onChange={(e) => setProductSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={productStatusFilter} onValueChange={setProductStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Products Table */}
          <Card>
            <CardHeader>
              <CardTitle>Products ({filteredProducts.length})</CardTitle>
              <CardDescription>Manage product listings and approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Seller</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="font-medium">{product.name}</div>
                        </TableCell>
                        <TableCell>{product.seller}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>${product.price.toFixed(2)}</TableCell>
                        <TableCell>{getProductStatusBadge(product.status)}</TableCell>
                        <TableCell>{product.views}</TableCell>
                        <TableCell>{new Date(product.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              
                              {product.status === 'pending' && (
                                <>
                                  <DropdownMenuItem onClick={() => handleProductAction(product.id, 'approve')}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Approve
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleProductAction(product.id, 'reject')}>
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Reject
                                  </DropdownMenuItem>
                                </>
                              )}
                              
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Product</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{product.name}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auctions" className="space-y-6">
          {/* Auction Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Auction Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search auctions..."
                    value={auctionSearchTerm}
                    onChange={(e) => setAuctionSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={auctionStatusFilter} onValueChange={setAuctionStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="ended">Ended</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Auctions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Auctions ({filteredAuctions.length})</CardTitle>
              <CardDescription>Monitor and manage auction listings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Auction</TableHead>
                      <TableHead>Seller</TableHead>
                      <TableHead>Current Bid</TableHead>
                      <TableHead>Starting Bid</TableHead>
                      <TableHead>Bids</TableHead>
                      <TableHead>Time Remaining</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAuctions.map((auction) => (
                      <TableRow key={auction.id}>
                        <TableCell>
                          <div className="font-medium">{auction.title}</div>
                        </TableCell>
                        <TableCell>{auction.seller}</TableCell>
                        <TableCell>${auction.currentBid.toFixed(2)}</TableCell>
                        <TableCell>${auction.startingBid.toFixed(2)}</TableCell>
                        <TableCell>{auction.bidCount}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {getTimeRemaining(auction.endTime)}
                          </div>
                        </TableCell>
                        <TableCell>{getAuctionStatusBadge(auction.status)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              
                              {auction.status === 'active' && (
                                <>
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                        <Trophy className="mr-2 h-4 w-4" />
                                        End Auction
                                      </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>End Auction</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to end this auction early? The current highest bidder will win.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleAuctionAction(auction.id, 'end')}>
                                          End Auction
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                  
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                        <XCircle className="mr-2 h-4 w-4" />
                                        Cancel Auction
                                      </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Cancel Auction</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to cancel this auction? All bids will be refunded.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction 
                                          onClick={() => handleAuctionAction(auction.id, 'cancel')}
                                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        >
                                          Cancel Auction
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};