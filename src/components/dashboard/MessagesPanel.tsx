
import { MessageSquare } from 'lucide-react';

const MessagesPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
      <h2 className="text-2xl font-bold mb-2">Messages</h2>
      <p className="text-muted-foreground">
        This feature is coming soon. You'll be able to communicate directly with your project team here.
      </p>
    </div>
  );
};

export default MessagesPanel;
