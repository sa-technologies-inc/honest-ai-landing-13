
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';

type Timesheet = {
  id: number;
  projectName: string;
  consultant: string;
  hours: number;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  description: string;
};

const TimesheetsPanel = () => {
  const { toast } = useToast();
  const [timesheets, setTimesheets] = useState<Timesheet[]>([
    {
      id: 1,
      projectName: 'HR Assistant Bot',
      consultant: 'Alex Johnson',
      hours: 8.5,
      date: '2024-04-10',
      status: 'pending',
      description: 'NLP model training and intent recognition implementation',
    },
    {
      id: 2,
      projectName: 'HR Assistant Bot',
      consultant: 'Maria Garcia',
      hours: 6,
      date: '2024-04-11',
      status: 'pending',
      description: 'Integration with HR knowledge base and API development',
    },
    {
      id: 3,
      projectName: 'Document Processing Agent',
      consultant: 'James Wilson',
      hours: 7.5,
      date: '2024-04-12',
      status: 'pending',
      description: 'Document parsing engine and entity extraction',
    },
    {
      id: 4,
      projectName: 'HR Assistant Bot',
      consultant: 'Alex Johnson',
      hours: 5,
      date: '2024-04-15',
      status: 'approved',
      description: 'Conversation flow improvements and error handling',
    },
    {
      id: 5,
      projectName: 'Document Processing Agent',
      consultant: 'Sarah Lee',
      hours: 8,
      date: '2024-04-16',
      status: 'approved',
      description: 'User interface development and frontend integration',
    },
  ]);

  const handleApprove = (id: number) => {
    setTimesheets(timesheets.map(sheet => 
      sheet.id === id ? { ...sheet, status: 'approved' } : sheet
    ));
    
    toast({
      title: "Timesheet Approved",
      description: "The timesheet has been approved successfully.",
    });
  };

  const handleReject = (id: number) => {
    setTimesheets(timesheets.map(sheet => 
      sheet.id === id ? { ...sheet, status: 'rejected' } : sheet
    ));
    
    toast({
      title: "Timesheet Rejected",
      description: "The timesheet has been rejected.",
      variant: "destructive",
    });
  };

  const pendingTimesheets = timesheets.filter(t => t.status === 'pending');
  const approvedTimesheets = timesheets.filter(t => t.status === 'approved');
  const rejectedTimesheets = timesheets.filter(t => t.status === 'rejected');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Timesheet Approval</h2>
        <p className="text-muted-foreground">
          Review and approve consultant timesheets for your projects
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pending Approval</CardTitle>
            <CardDescription>
              Timesheets awaiting your review
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">{pendingTimesheets.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Approved</CardTitle>
            <CardDescription>
              Recently approved timesheets
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-2xl font-bold">{approvedTimesheets.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Rejected</CardTitle>
            <CardDescription>
              Timesheets that need revision
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              <span className="text-2xl font-bold">{rejectedTimesheets.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Timesheets</CardTitle>
          <CardDescription>
            Review and manage consultant hours for your projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Consultant</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timesheets.map((timesheet) => (
                <TableRow key={timesheet.id}>
                  <TableCell>
                    {new Date(timesheet.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{timesheet.projectName}</TableCell>
                  <TableCell>{timesheet.consultant}</TableCell>
                  <TableCell className="max-w-[200px] truncate" title={timesheet.description}>
                    {timesheet.description}
                  </TableCell>
                  <TableCell>{timesheet.hours} hrs</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        timesheet.status === 'approved' 
                          ? 'outline' 
                          : timesheet.status === 'pending' 
                          ? 'secondary' 
                          : 'destructive'
                      }
                      className={timesheet.status === 'approved' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}
                    >
                      {timesheet.status === 'approved' 
                        ? 'Approved' 
                        : timesheet.status === 'pending' 
                        ? 'Pending' 
                        : 'Rejected'
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {timesheet.status === 'pending' && (
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-green-600 hover:bg-green-100 hover:text-green-700"
                          onClick={() => handleApprove(timesheet.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:bg-red-100 hover:text-red-700"
                          onClick={() => handleReject(timesheet.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimesheetsPanel;
