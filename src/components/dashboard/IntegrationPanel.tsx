import { useState } from 'react';
import { Sliders, Check, X, AlertTriangle, RefreshCw, ExternalLink, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  isConnected: boolean;
  status: 'active' | 'inactive' | 'error';
  category: 'crm' | 'communication' | 'productivity' | 'ai' | 'custom';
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
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [isAddIntegrationOpen, setIsAddIntegrationOpen] = useState(false);
  const [newIntegration, setNewIntegration] = useState<{
    name: string;
    description: string;
    category: 'crm' | 'communication' | 'productivity' | 'ai' | 'custom';
    iconUrl: string;
  }>({
    name: '',
    description: '',
    category: 'custom',
    iconUrl: ''
  });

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

  const handleOpenSettings = (integration: Integration) => {
    setSelectedIntegration(integration);
    setIsSettingsOpen(true);
  };

  const handleSaveSettings = () => {
    if (selectedIntegration) {
      toast({
        title: "Settings saved",
        description: `Settings for ${selectedIntegration.name} have been updated.`
      });
    }
    setIsSettingsOpen(false);
  };

  const handleAddIntegration = () => {
    if (!newIntegration.name || !newIntegration.description) {
      toast({
        title: "Required fields missing",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const newId = `custom-${Date.now()}`;
    const customIntegration: Integration = {
      id: newId,
      name: newIntegration.name,
      description: newIntegration.description,
      icon: newIntegration.iconUrl || "/placeholder.svg",
      isConnected: false,
      status: 'inactive',
      category: newIntegration.category
    };

    setIntegrations([...integrations, customIntegration]);
    setNewIntegration({
      name: '',
      description: '',
      category: 'custom',
      iconUrl: ''
    });
    setIsAddIntegrationOpen(false);

    toast({
      title: "Integration added",
      description: `${customIntegration.name} has been added to your integrations.`
    });
  };

  const filteredIntegrations = activeTab === 'all' 
    ? integrations 
    : integrations.filter(integration => integration.category === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Integrations</h2>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button onClick={() => setIsAddIntegrationOpen(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Integration
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="crm">CRM</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
          <TabsTrigger value="ai">AI</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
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
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder.svg";
                        }}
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
                    onClick={() => handleOpenSettings(integration)}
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

      {/* Integration Settings Dialog */}
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Integration Settings</DialogTitle>
            <DialogDescription>
              Configure settings for {selectedIntegration?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="webhook-url">Webhook URL</Label>
              <Input id="webhook-url" placeholder="https://" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="api-key">API Key</Label>
              <Input id="api-key" type="password" placeholder="Enter API key" />
            </div>
            <div className="grid gap-2">
              <Label>Advanced Options</Label>
              <div className="flex items-center space-x-2">
                <Switch id="auto-sync" />
                <Label htmlFor="auto-sync" className="cursor-pointer">Enable auto-sync</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSettingsOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveSettings}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Custom Integration Dialog */}
      <Dialog open={isAddIntegrationOpen} onOpenChange={setIsAddIntegrationOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Custom Integration</DialogTitle>
            <DialogDescription>
              Connect a new service or platform to your account
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="integration-name">Integration Name *</Label>
              <Input 
                id="integration-name" 
                placeholder="e.g., My CRM Service" 
                value={newIntegration.name}
                onChange={(e) => setNewIntegration({...newIntegration, name: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="integration-description">Description *</Label>
              <Input 
                id="integration-description" 
                placeholder="Briefly describe this integration" 
                value={newIntegration.description}
                onChange={(e) => setNewIntegration({...newIntegration, description: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="integration-category">Category</Label>
              <select 
                id="integration-category" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={newIntegration.category}
                onChange={(e) => setNewIntegration({...newIntegration, category: e.target.value as any})}
              >
                <option value="crm">CRM</option>
                <option value="communication">Communication</option>
                <option value="productivity">Productivity</option>
                <option value="ai">AI</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="integration-icon">Icon URL (optional)</Label>
              <Input 
                id="integration-icon" 
                placeholder="https://example.com/icon.png" 
                value={newIntegration.iconUrl}
                onChange={(e) => setNewIntegration({...newIntegration, iconUrl: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddIntegrationOpen(false)}>Cancel</Button>
            <Button onClick={handleAddIntegration}>Add Integration</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default IntegrationPanel;
