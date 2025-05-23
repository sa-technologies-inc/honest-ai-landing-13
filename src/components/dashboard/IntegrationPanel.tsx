
import { useState } from 'react';
import { Sliders, Check, X, AlertTriangle, RefreshCw, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  isConnected: boolean;
  status: 'active' | 'inactive' | 'error';
  category: 'crm' | 'communication' | 'productivity' | 'ai';
}

const initialIntegrations: Integration[] = [
  {
    id: 'slack',
    name: 'Slack',
    description: 'Connect your AI agent to your Slack workspace',
    icon: '/lovable-uploads/ce582cec-fec5-4e96-8206-62af0e9534c7.png',
    isConnected: true,
    status: 'active',
    category: 'communication'
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Connect your AI agent to Microsoft Teams',
    icon: '/lovable-uploads/468840ba-1c25-4bd8-832b-4668dbd5e533.png',
    isConnected: false,
    status: 'inactive',
    category: 'communication'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Integrate with your Salesforce CRM',
    icon: '/lovable-uploads/88a1c993-cbae-4e22-b941-171e8c2bbbb2.png',
    isConnected: true,
    status: 'error',
    category: 'crm'
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    description: 'Connect your AI agent to Zendesk support',
    icon: '/lovable-uploads/864c8952-d9e5-47ad-a312-b43171a05398.png',
    isConnected: false,
    status: 'inactive',
    category: 'crm'
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'Add advanced AI capabilities with OpenAI',
    icon: '/lovable-uploads/2d2a4ec1-1505-402c-8b66-01a9f97f6d8d.png',
    isConnected: true,
    status: 'active',
    category: 'ai'
  },
  {
    id: 'google',
    name: 'Google Workspace',
    description: 'Connect to Google Drive, Docs, and more',
    icon: '/lovable-uploads/360c0bac-caee-4412-bdaa-dd3471804225.png',
    isConnected: false,
    status: 'inactive',
    category: 'productivity'
  }
];

const IntegrationPanel = () => {
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations);
  const [activeTab, setActiveTab] = useState<string>('all');
  const { toast } = useToast();

  const handleToggleIntegration = (id: string) => {
    setIntegrations(prevIntegrations => 
      prevIntegrations.map(integration => 
        integration.id === id 
          ? { 
              ...integration, 
              isConnected: !integration.isConnected,
              status: !integration.isConnected ? 'active' : 'inactive'
            } 
          : integration
      )
    );

    const integration = integrations.find(i => i.id === id);
    if (integration) {
      const action = integration.isConnected ? 'disconnected from' : 'connected to';
      toast({
        title: `${integration.name} ${action} your account`,
        description: integration.isConnected 
          ? `${integration.name} integration has been disabled.` 
          : `${integration.name} integration is now active.`
      });
    }
  };

  const handleFixIntegration = (id: string) => {
    setIntegrations(prevIntegrations => 
      prevIntegrations.map(integration => 
        integration.id === id 
          ? { ...integration, status: 'active' } 
          : integration
      )
    );

    const integration = integrations.find(i => i.id === id);
    if (integration) {
      toast({
        title: `${integration.name} integration fixed`,
        description: `The connection with ${integration.name} has been restored.`,
      });
    }
  };

  const filteredIntegrations = activeTab === 'all' 
    ? integrations 
    : integrations.filter(integration => integration.category === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Integrations</h2>
        <Button variant="outline" className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="crm">CRM</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
          <TabsTrigger value="ai">AI</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIntegrations.map((integration) => (
              <Card key={integration.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img 
                        src={integration.icon} 
                        alt={integration.name} 
                        className="h-8 w-8 rounded"
                      />
                      <CardTitle className="text-base">{integration.name}</CardTitle>
                    </div>
                    <Badge 
                      variant={
                        integration.status === 'active' 
                          ? 'default' 
                          : integration.status === 'error' 
                            ? 'destructive' 
                            : 'outline'
                      }
                      className="rounded-sm"
                    >
                      {integration.status === 'active' && 'Active'}
                      {integration.status === 'inactive' && 'Inactive'}
                      {integration.status === 'error' && 'Error'}
                    </Badge>
                  </div>
                  <CardDescription className="mt-1">{integration.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {integration.status === 'error' && (
                    <div className="bg-red-50 text-red-700 p-2 rounded text-sm flex items-start gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <p>Connection error detected. Please refresh or reconnect.</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">
                      {integration.isConnected ? 'Connected' : 'Disconnected'}
                    </span>
                    <Switch
                      checked={integration.isConnected}
                      onCheckedChange={() => handleToggleIntegration(integration.id)}
                    />
                  </div>
                </CardContent>
                <CardFooter className="border-t bg-muted/20 flex justify-between">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs"
                  >
                    Settings
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                  
                  {integration.status === 'error' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-xs"
                      onClick={() => handleFixIntegration(integration.id)}
                    >
                      Fix Connection
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
          
          {filteredIntegrations.length === 0 && (
            <div className="py-8 text-center text-muted-foreground">
              No integrations found in this category.
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IntegrationPanel;
