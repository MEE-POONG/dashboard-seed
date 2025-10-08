import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Search, Flag, Eye, CheckCircle, XCircle, MessageSquare, Image, Video, FileText } from 'lucide-react';

interface Report {
  id: string;
  type: 'product' | 'user' | 'auction' | 'review' | 'message';
  reportedBy: string;
  targetId: string;
  targetName: string;
  reason: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  adminNotes?: string;
}

interface FlaggedContent {
  id: string;
  type: 'content' | 'image' | 'video' | 'text';
  content: string;
  author: string;
  location: string;
  flagReason: string;
  autoDetected: boolean;
  confidence: number;
  status: 'flagged' | 'approved' | 'removed';
  createdAt: string;
}

// Mock data
const mockReports: Report[] = [
  {
    id: '1',
    type: 'product',
    reportedBy: 'user_123',
    targetId: 'prod_456',
    targetName: 'Suspicious Electronics',
    reason: 'counterfeit',
    description: 'This product appears to be a counterfeit version of a popular brand.',
    status: 'pending',
    severity: 'high',
    createdAt: '2024-01-30T14:30:00Z'
  },
  {
    id: '2',
    type: 'user',
    reportedBy: 'seller_789',
    targetId: 'user_999',
    targetName: 'abusive_buyer',
    reason: 'harassment',
    description: 'User has been sending threatening messages and leaving fake negative reviews.',
    status: 'reviewed',
    severity: 'critical',
    createdAt: '2024-01-29T16:45:00Z',
    reviewedBy: 'admin_alice',
    reviewedAt: '2024-01-30T09:00:00Z',
    adminNotes: 'User has been banned for 30 days. Pattern of abusive behavior confirmed.'
  },
];

const mockFlaggedContent: FlaggedContent[] = [
  {
    id: '1',
    type: 'text',
    content: 'This is some inappropriate content that violates our guidelines...',
    author: 'bad_user',
    location: 'Product Review #123',
    flagReason: 'Inappropriate language',
    autoDetected: true,
    confidence: 0.92,
    status: 'flagged',
    createdAt: '2024-01-30T13:20:00Z'
  },
  {
    id: '2',
    type: 'image',
    content: 'image_url_placeholder.jpg',
    author: 'seller_suspicious',
    location: 'Product Listing #456',
    flagReason: 'Inappropriate image',
    autoDetected: false,
    confidence: 1.0,
    status: 'flagged',
    createdAt: '2024-01-30T12:15:00Z'
  },
];

interface ReportsFlaggedContentProps {
  onReportAction?: (reportId: string, action: string, notes?: string) => void;
  onContentAction?: (contentId: string, action: string) => void;
}

export const ReportsFlaggedContent: React.FC<ReportsFlaggedContentProps> = ({
  onReportAction,
  onContentAction
}) => {
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [flaggedContent, setFlaggedContent] = useState<FlaggedContent[]>(mockFlaggedContent);
  const [reportSearchTerm, setReportSearchTerm] = useState('');
  const [contentSearchTerm, setContentSearchTerm] = useState('');
  const [reportStatusFilter, setReportStatusFilter] = useState('all');
  const [contentStatusFilter, setContentStatusFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [adminNotes, setAdminNotes] = useState('');

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.targetName.toLowerCase().includes(reportSearchTerm.toLowerCase()) ||
                         report.reportedBy.toLowerCase().includes(reportSearchTerm.toLowerCase()) ||
                         report.reason.toLowerCase().includes(reportSearchTerm.toLowerCase());
    const matchesStatus = reportStatusFilter === 'all' || report.status === reportStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredContent = flaggedContent.filter(content => {
    const matchesSearch = content.content.toLowerCase().includes(contentSearchTerm.toLowerCase()) ||
                         content.author.toLowerCase().includes(contentSearchTerm.toLowerCase()) ||
                         content.flagReason.toLowerCase().includes(contentSearchTerm.toLowerCase());
    const matchesStatus = contentStatusFilter === 'all' || content.status === contentStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleReportAction = (reportId: string, action: string) => {
    setReports(prevReports => 
      prevReports.map(report => {
        if (report.id === reportId) {
          return {
            ...report,
            status: action as Report['status'],
            reviewedBy: 'current_admin',
            reviewedAt: new Date().toISOString(),
            adminNotes: adminNotes || undefined
          };
        }
        return report;
      })
    );
    onReportAction?.(reportId, action, adminNotes);
    setAdminNotes('');
    setSelectedReport(null);
  };

  const handleContentAction = (contentId: string, action: string) => {
    setFlaggedContent(prevContent => 
      prevContent.map(content => {
        if (content.id === contentId) {
          return { ...content, status: action as FlaggedContent['status'] };
        }
        return content;
      })
    );
    onContentAction?.(contentId, action);
  };

  const getReportStatusBadge = (status: Report['status']) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'reviewed':
        return <Badge className="bg-blue-100 text-blue-800">Reviewed</Badge>;
      case 'resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'dismissed':
        return <Badge className="bg-gray-100 text-gray-800">Dismissed</Badge>;
    }
  };

  const getSeverityBadge = (severity: Report['severity']) => {
    switch (severity) {
      case 'critical':
        return <Badge className="bg-red-600 text-white">Critical</Badge>;
      case 'high':
        return <Badge variant="destructive">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
    }
  };

  const getContentStatusBadge = (status: FlaggedContent['status']) => {
    switch (status) {
      case 'flagged':
        return <Badge variant="destructive">Flagged</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'removed':
        return <Badge className="bg-red-100 text-red-800">Removed</Badge>;
    }
  };

  const getContentTypeIcon = (type: FlaggedContent['type']) => {
    switch (type) {
      case 'text':
        return <FileText className="h-4 w-4" />;
      case 'image':
        return <Image className="h-4 w-4" />;
      case 'video':
        return <Video className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Reports & Flagged Content</h2>
        <p className="text-muted-foreground">Review and manage user reports and flagged content</p>
      </div>

      {/* Reports Section */}
      <Card>
        <CardHeader>
          <CardTitle>User Reports</CardTitle>
          <CardDescription>Review reports submitted by users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reports..."
                value={reportSearchTerm}
                onChange={(e) => setReportSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={reportStatusFilter} onValueChange={setReportStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report Details</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Reported By</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{report.targetName}</div>
                        <div className="text-sm text-muted-foreground">{report.reason}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{report.type}</Badge>
                    </TableCell>
                    <TableCell>{report.reportedBy}</TableCell>
                    <TableCell>{getSeverityBadge(report.severity)}</TableCell>
                    <TableCell>{getReportStatusBadge(report.status)}</TableCell>
                    <TableCell>{new Date(report.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedReport(report)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Report Details</DialogTitle>
                              <DialogDescription>
                                Review and take action on this report
                              </DialogDescription>
                            </DialogHeader>
                            
                            {selectedReport && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Target</Label>
                                    <p className="text-sm">{selectedReport.targetName}</p>
                                  </div>
                                  <div>
                                    <Label>Reported By</Label>
                                    <p className="text-sm">{selectedReport.reportedBy}</p>
                                  </div>
                                  <div>
                                    <Label>Reason</Label>
                                    <p className="text-sm">{selectedReport.reason}</p>
                                  </div>
                                  <div>
                                    <Label>Severity</Label>
                                    <div className="mt-1">{getSeverityBadge(selectedReport.severity)}</div>
                                  </div>
                                </div>
                                
                                <div>
                                  <Label>Description</Label>
                                  <p className="text-sm mt-1">{selectedReport.description}</p>
                                </div>
                                
                                {selectedReport.adminNotes && (
                                  <div>
                                    <Label>Admin Notes</Label>
                                    <p className="text-sm mt-1">{selectedReport.adminNotes}</p>
                                  </div>
                                )}
                                
                                {selectedReport.status === 'pending' && (
                                  <div>
                                    <Label htmlFor="admin-notes">Add Notes (Optional)</Label>
                                    <Textarea
                                      id="admin-notes"
                                      value={adminNotes}
                                      onChange={(e) => setAdminNotes(e.target.value)}
                                      placeholder="Add any notes about your decision..."
                                      className="mt-1"
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                            
                            <DialogFooter>
                              {selectedReport?.status === 'pending' && (
                                <div className="flex gap-2">
                                  <Button
                                    variant="outline"
                                    onClick={() => handleReportAction(selectedReport.id, 'dismissed')}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Dismiss
                                  </Button>
                                  <Button
                                    onClick={() => handleReportAction(selectedReport.id, 'resolved')}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Resolve
                                  </Button>
                                </div>
                              )}
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Flagged Content Section */}
      <Card>
        <CardHeader>
          <CardTitle>Flagged Content</CardTitle>
          <CardDescription>Review content flagged by automated systems or users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search flagged content..."
                value={contentSearchTerm}
                onChange={(e) => setContentSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={contentStatusFilter} onValueChange={setContentStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="removed">Removed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Content</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Flag Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContent.map((content) => (
                  <TableRow key={content.id}>
                    <TableCell>
                      <div className="max-w-xs truncate">{content.content}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getContentTypeIcon(content.type)}
                        <Badge variant="outline">{content.type}</Badge>
                      </div>
                    </TableCell>
                    <TableCell>{content.author}</TableCell>
                    <TableCell>{content.location}</TableCell>
                    <TableCell>{content.flagReason}</TableCell>
                    <TableCell>{getContentStatusBadge(content.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {content.autoDetected && <Flag className="h-3 w-3 text-orange-500" />}
                        {Math.round(content.confidence * 100)}%
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {content.status === 'flagged' && (
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleContentAction(content.id, 'approved')}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Remove Content</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to remove this content? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleContentAction(content.id, 'removed')}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Remove Content
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};