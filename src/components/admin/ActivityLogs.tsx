import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Download, Calendar, User, Package, ShoppingCart, Gavel } from 'lucide-react';

interface ActivityLog {
  id: string;
  type: 'user' | 'product' | 'auction' | 'order' | 'system';
  action: string;
  user: string;
  target?: string;
  timestamp: string;
  details: string;
  severity: 'low' | 'medium' | 'high';
}

// Mock activity data
const mockActivities: ActivityLog[] = [
  {
    id: '1',
    type: 'user',
    action: 'User Registration',
    user: 'john_doe',
    timestamp: '2024-01-30T14:30:00Z',
    details: 'New user registered with email verification',
    severity: 'low'
  },
  {
    id: '2',
    type: 'product',
    action: 'Product Approved',
    user: 'admin_alice',
    target: 'Wireless Headphones',
    timestamp: '2024-01-30T14:25:00Z',
    details: 'Product approved after review',
    severity: 'medium'
  },
  {
    id: '3',
    type: 'auction',
    action: 'Auction Ended',
    user: 'system',
    target: 'Vintage Camera Collection',
    timestamp: '2024-01-30T14:20:00Z',
    details: 'Auction ended automatically, winner notified',
    severity: 'medium'
  },
  {
    id: '4',
    type: 'user',
    action: 'User Banned',
    user: 'admin_bob',
    target: 'suspicious_user',
    timestamp: '2024-01-30T14:15:00Z',
    details: 'User banned for violating terms of service',
    severity: 'high'
  },
  {
    id: '5',
    type: 'order',
    action: 'Order Placed',
    user: 'jane_customer',
    target: 'Order #12345',
    timestamp: '2024-01-30T14:10:00Z',
    details: 'Order placed for $129.99',
    severity: 'low'
  },
  {
    id: '6',
    type: 'system',
    action: 'Database Backup',
    user: 'system',
    timestamp: '2024-01-30T14:00:00Z',
    details: 'Automated database backup completed successfully',
    severity: 'low'
  },
  {
    id: '7',
    type: 'product',
    action: 'Product Rejected',
    user: 'admin_charlie',
    target: 'Suspicious Electronics',
    timestamp: '2024-01-30T13:45:00Z',
    details: 'Product rejected due to policy violations',
    severity: 'high'
  },
  {
    id: '8',
    type: 'auction',
    action: 'Bid Placed',
    user: 'bidder_123',
    target: 'Antique Furniture Set',
    timestamp: '2024-01-30T13:40:00Z',
    details: 'Bid placed for $1,200.00',
    severity: 'low'
  },
];

interface ActivityLogsProps {
  onExportLogs?: () => void;
}

export const ActivityLogs: React.FC<ActivityLogsProps> = ({ onExportLogs }) => {
  const [activities, setActivities] = useState<ActivityLog[]>(mockActivities);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const activitiesPerPage = 10;

  const filteredActivities = activities
    .filter(activity => {
      const matchesSearch = activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           activity.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (activity.target && activity.target.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = typeFilter === 'all' || activity.type === typeFilter;
      const matchesSeverity = severityFilter === 'all' || activity.severity === severityFilter;
      
      let matchesDate = true;
      if (dateFilter !== 'all') {
        const activityDate = new Date(activity.timestamp);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        switch (dateFilter) {
          case 'today':
            matchesDate = activityDate >= today;
            break;
          case 'week': {
            const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            matchesDate = activityDate >= weekAgo;
            break;
          }
          case 'month': {
            const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
            matchesDate = activityDate >= monthAgo;
            break;
          }
        }
      }
      
      return matchesSearch && matchesType && matchesSeverity && matchesDate;
    })
    .sort((a, b) => {
      let aValue: any = a[sortBy as keyof ActivityLog];
      let bValue: any = b[sortBy as keyof ActivityLog];
      
      if (sortBy === 'timestamp') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredActivities.length / activitiesPerPage);
  const paginatedActivities = filteredActivities.slice(
    (currentPage - 1) * activitiesPerPage,
    currentPage * activitiesPerPage
  );

  const getTypeIcon = (type: ActivityLog['type']) => {
    switch (type) {
      case 'user':
        return <User className="h-4 w-4" />;
      case 'product':
        return <Package className="h-4 w-4" />;
      case 'auction':
        return <Gavel className="h-4 w-4" />;
      case 'order':
        return <ShoppingCart className="h-4 w-4" />;
      case 'system':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: ActivityLog['type']) => {
    const colors = {
      user: 'bg-blue-100 text-blue-800',
      product: 'bg-green-100 text-green-800',
      auction: 'bg-purple-100 text-purple-800',
      order: 'bg-orange-100 text-orange-800',
      system: 'bg-gray-100 text-gray-800'
    };
    
    return <Badge className={colors[type]}>{type}</Badge>;
  };

  const getSeverityBadge = (severity: ActivityLog['severity']) => {
    switch (severity) {
      case 'high':
        return <Badge variant="destructive">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
    }
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString()
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Activity Logs</h2>
          <p className="text-muted-foreground">Monitor all system activities and user actions</p>
        </div>
        <Button onClick={onExportLogs} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Logs
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="product">Product</SelectItem>
                <SelectItem value="auction">Auction</SelectItem>
                <SelectItem value="order">Order</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>

            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last Week</SelectItem>
                <SelectItem value="month">Last Month</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setTypeFilter('all');
                setSeverityFilter('all');
                setDateFilter('all');
              }}
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Logs ({filteredActivities.length})</CardTitle>
          <CardDescription>
            Showing {paginatedActivities.length} of {filteredActivities.length} activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('timestamp')}
                      className="h-auto p-0 font-semibold"
                    >
                      Timestamp
                      {sortBy === 'timestamp' && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('type')}
                      className="h-auto p-0 font-semibold"
                    >
                      Type
                      {sortBy === 'type' && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('action')}
                      className="h-auto p-0 font-semibold"
                    >
                      Action
                      {sortBy === 'action' && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('user')}
                      className="h-auto p-0 font-semibold"
                    >
                      User
                      {sortBy === 'user' && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                    </Button>
                  </TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('severity')}
                      className="h-auto p-0 font-semibold"
                    >
                      Severity
                      {sortBy === 'severity' && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedActivities.map((activity) => {
                  const { date, time } = formatTimestamp(activity.timestamp);
                  return (
                    <TableRow key={activity.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{date}</div>
                          <div className="text-sm text-muted-foreground">{time}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(activity.type)}
                          {getTypeBadge(activity.type)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{activity.action}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{activity.user}</div>
                      </TableCell>
                      <TableCell>
                        {activity.target && (
                          <div className="text-sm">{activity.target}</div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground max-w-xs truncate">
                          {activity.details}
                        </div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(activity.severity)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between space-x-2 py-4">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};