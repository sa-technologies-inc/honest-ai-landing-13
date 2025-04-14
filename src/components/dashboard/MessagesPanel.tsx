
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Send, PaperclipIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type MessageSender = 'client' | 'agency';

type Message = {
  id: number;
  content: string;
  sender: MessageSender;
  timestamp: string;
  read: boolean;
  avatar?: string;
};

const MessagesPanel = () => {
  const [newMessage, setNewMessage] = useState('');
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "Hello! How's the HR Assistant Bot coming along?",
      sender: 'agency',
      timestamp: '10:30 AM',
      read: true,
      avatar: '/placeholder.svg',
    },
    {
      id: 2,
      content: "We're making good progress. The core functionality is working well, and we're now refining the responses.",
      sender: 'client',
      timestamp: '10:45 AM',
      read: true,
    },
    {
      id: 3,
      content: "Great! When do you think we can see a demo?",
      sender: 'agency',
      timestamp: '11:00 AM',
      read: true,
      avatar: '/placeholder.svg',
    },
    {
      id: 4,
      content: "I've scheduled a demo for next Tuesday at 2 PM. You'll receive a calendar invite shortly.",
      sender: 'client',
      timestamp: '11:15 AM',
      read: true,
    },
    {
      id: 5,
      content: "Perfect! Looking forward to it. Do you need any additional information from our side?",
      sender: 'agency',
      timestamp: '11:30 AM',
      read: true,
      avatar: '/placeholder.svg',
    },
  ]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg: Message = {
      id: messages.length + 1,
      content: newMessage.trim(),
      sender: 'client',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');

    // Simulate response after a delay
    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        content: "Thanks for your message! I'll review this and get back to you soon.",
        sender: 'agency',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        avatar: '/placeholder.svg',
      };
      setMessages(prev => [...prev, response]);
    }, 3000);
  };

  const handleAttachment = () => {
    toast({
      title: "Attachment",
      description: "File upload functionality would be implemented in a production environment.",
    });
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Messages</h2>
        <p className="text-muted-foreground">
          Chat with your project manager and team
        </p>
      </div>

      <Card className="mt-4 flex flex-1 flex-col overflow-hidden">
        <div className="flex items-center border-b p-4">
          <Avatar className="h-10 w-10 mr-3">
            <AvatarImage src="/placeholder.svg" alt="Project Manager" />
            <AvatarFallback>PM</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">Jane Smith</p>
            <p className="text-xs text-muted-foreground">Project Manager • Online</p>
          </div>
        </div>

        <CardContent className="flex-1 overflow-auto p-4">
          <div className="flex flex-col space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[80%] ${message.sender === 'client' ? 'flex-row-reverse' : 'flex-row'}`}>
                  {message.sender === 'agency' && (
                    <Avatar className={`h-8 w-8 ${message.sender === 'client' ? 'ml-2' : 'mr-2'}`}>
                      <AvatarImage src={message.avatar} alt="Avatar" />
                      <AvatarFallback>PM</AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div 
                    className={`rounded-lg p-3 ${
                      message.sender === 'client' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className={`text-right text-xs ${
                      message.sender === 'client' 
                        ? 'text-primary-foreground/80' 
                        : 'text-secondary-foreground/80'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>

        <div className="border-t p-3">
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              className="shrink-0"
              onClick={handleAttachment}
            >
              <PaperclipIcon className="h-5 w-5" />
              <span className="sr-only">Attach file</span>
            </Button>
            
            <Input 
              placeholder="Type your message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage();
                }
              }}
              className="flex-1"
            />
            
            <Button 
              className="shrink-0" 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MessagesPanel;
