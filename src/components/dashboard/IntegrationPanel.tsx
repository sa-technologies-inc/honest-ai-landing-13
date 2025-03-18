
import { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Slack, MessageCircle } from 'lucide-react';

const IntegrationPanel = () => {
  const [slackWebhookUrl, setSlackWebhookUrl] = useState('');
  const [teamsWebhookUrl, setTeamsWebhookUrl] = useState('');
  const [slackConnected, setSlackConnected] = useState(false);
  const [teamsConnected, setTeamsConnected] = useState(false);
  const { toast } = useToast();

  const handleSlackConnect = () => {
    if (!slackWebhookUrl) {
      toast({
        title: "Error",
        description: "Please enter a valid Slack webhook URL",
        variant: "destructive",
      });
      return;
    }

    // Simulating connection
    setTimeout(() => {
      setSlackConnected(true);
      toast({
        title: "Success",
        description: "Slack integration connected successfully!",
      });
    }, 1500);
  };

  const handleTeamsConnect = () => {
    if (!teamsWebhookUrl) {
      toast({
        title: "Error",
        description: "Please enter a valid Microsoft Teams webhook URL",
        variant: "destructive",
      });
      return;
    }

    // Simulating connection
    setTimeout(() => {
      setTeamsConnected(true);
      toast({
        title: "Success",
        description: "Microsoft Teams integration connected successfully!",
      });
    }, 1500);
  };

  const handleDisconnect = (platform: 'slack' | 'teams') => {
    if (platform === 'slack') {
      setSlackConnected(false);
      setSlackWebhookUrl('');
      toast({
        title: "Disconnected",
        description: "Slack integration has been disconnected",
      });
    } else {
      setTeamsConnected(false);
      setTeamsWebhookUrl('');
      toast({
        title: "Disconnected",
        description: "Microsoft Teams integration has been disconnected",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Integrations</h2>
        <p className="text-muted-foreground">
          Connect your accounts to receive notifications and updates
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Slack className="h-5 w-5 text-[#4A154B]" />
              <CardTitle>Slack</CardTitle>
            </div>
            <CardDescription>
              Connect your Slack workspace to receive project updates and notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!slackConnected ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="slack-webhook">Slack Webhook URL</Label>
                  <Input
                    id="slack-webhook"
                    placeholder="https://hooks.slack.com/services/..."
                    value={slackWebhookUrl}
                    onChange={(e) => setSlackWebhookUrl(e.target.value)}
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  <a 
                    href="https://api.slack.com/messaging/webhooks" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Learn how to create a Slack webhook
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-md bg-primary/10 p-3 text-sm">
                <p className="font-medium text-primary">Connected to Slack</p>
                <p className="mt-1 text-muted-foreground">
                  You will receive notifications for project updates, messages, and timesheet approvals.
                </p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            {!slackConnected ? (
              <Button onClick={handleSlackConnect}>
                Connect Slack
              </Button>
            ) : (
              <Button variant="outline" onClick={() => handleDisconnect('slack')}>
                Disconnect
              </Button>
            )}
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-[#6264A7]" />
              <CardTitle>Microsoft Teams</CardTitle>
            </div>
            <CardDescription>
              Connect Microsoft Teams to receive project updates and notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!teamsConnected ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="teams-webhook">Teams Webhook URL</Label>
                  <Input
                    id="teams-webhook"
                    placeholder="https://outlook.office.com/webhook/..."
                    value={teamsWebhookUrl}
                    onChange={(e) => setTeamsWebhookUrl(e.target.value)}
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  <a 
                    href="https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Learn how to create a Teams webhook
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-md bg-primary/10 p-3 text-sm">
                <p className="font-medium text-primary">Connected to Microsoft Teams</p>
                <p className="mt-1 text-muted-foreground">
                  You will receive notifications for project updates, messages, and timesheet approvals.
                </p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            {!teamsConnected ? (
              <Button onClick={handleTeamsConnect}>
                Connect Teams
              </Button>
            ) : (
              <Button variant="outline" onClick={() => handleDisconnect('teams')}>
                Disconnect
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default IntegrationPanel;
