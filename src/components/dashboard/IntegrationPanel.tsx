
import { Sliders } from 'lucide-react';

const IntegrationPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <Sliders className="h-12 w-12 text-muted-foreground mb-4" />
      <h2 className="text-2xl font-bold mb-2">Integrations</h2>
      <p className="text-muted-foreground">
        Connect your AI agents with your existing tools and systems. Integrations will be available soon.
      </p>
    </div>
  );
};

export default IntegrationPanel;
