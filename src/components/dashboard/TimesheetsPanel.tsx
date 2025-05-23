
import { Clock } from 'lucide-react';

const TimesheetsPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <Clock className="h-12 w-12 text-muted-foreground mb-4" />
      <h2 className="text-2xl font-bold mb-2">Timesheets</h2>
      <p className="text-muted-foreground">
        View developer time spent on your projects. This feature will be available soon.
      </p>
    </div>
  );
};

export default TimesheetsPanel;
