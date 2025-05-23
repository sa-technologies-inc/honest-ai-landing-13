
import { CreditCard } from 'lucide-react';

const BillingPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
      <h2 className="text-2xl font-bold mb-2">Billing</h2>
      <p className="text-muted-foreground">
        Your billing information and invoices will be available here soon.
      </p>
    </div>
  );
};

export default BillingPanel;
