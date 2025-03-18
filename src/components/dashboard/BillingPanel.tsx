
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CreditCard, Download, FileText } from 'lucide-react';

type Invoice = {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
};

const invoices: Invoice[] = [
  {
    id: 'INV-001',
    date: '2024-04-01',
    amount: 3500.00,
    status: 'paid',
    description: 'Customer Support Bot - Final Payment',
  },
  {
    id: 'INV-002',
    date: '2024-03-15',
    amount: 2800.00,
    status: 'paid',
    description: 'Sales Assistant - Final Payment',
  },
  {
    id: 'INV-003',
    date: '2024-04-15',
    amount: 1500.00,
    status: 'pending',
    description: 'HR Assistant Bot - Progress Payment',
  },
  {
    id: 'INV-004',
    date: '2024-04-30',
    amount: 2000.00,
    status: 'pending',
    description: 'Document Processing Agent - Initial Payment',
  },
];

const BillingPanel = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Billing & Payments</h2>
        <p className="text-muted-foreground">
          View and manage your invoices and payment methods
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
            <CardDescription>
              Your current payment method on file
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-input p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Corporate Card</p>
                  <p className="text-sm text-muted-foreground">VISA ending in 4242</p>
                  <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                </div>
                <CreditCard className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Update Payment Method
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Billing Summary</CardTitle>
            <CardDescription>
              Your current billing status
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label>Next invoice</Label>
              <div className="flex justify-between items-baseline">
                <p className="text-sm text-muted-foreground">May 15, 2024</p>
                <p className="text-xl font-semibold">$1,800.00</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label>Payment status</Label>
              <div className="flex justify-between items-baseline">
                <p className="text-sm text-muted-foreground">All invoices up to date</p>
                <p className="text-sm font-medium text-green-600">Good standing</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label>Year to date</Label>
              <div className="flex justify-between items-baseline">
                <p className="text-sm text-muted-foreground">Total spent in 2024</p>
                <p className="text-lg font-semibold">$9,800.00</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>
                Your recent invoice history
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <FileText className="mr-2 h-4 w-4" />
              Request Invoice
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                  <TableCell>{invoice.description}</TableCell>
                  <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      invoice.status === 'paid' 
                        ? 'bg-green-100 text-green-700'
                        : invoice.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {invoice.status === 'paid' ? 'Paid' : invoice.status === 'pending' ? 'Pending' : 'Overdue'}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Download</span>
                    </Button>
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

export default BillingPanel;
