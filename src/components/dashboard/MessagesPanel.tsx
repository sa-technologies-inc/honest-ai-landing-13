
import { useState } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Message {
  id: number;
  sender: 'client' | 'team';
  content: string;
  timestamp: string;
}

// Demo data
const projectMessages: Message[] = [
  {
    id: 1,
    sender: 'team',
    content: "Hi there! Your AI agent project is progressing well. We've completed phase 1 and are moving to phase 2.",
    timestamp: '2023-05-20T10:30:00'
  },
  {
    id: 2,
    sender: 'client',
    content: 'That sounds great! When can we see a demo of the current progress?',
    timestamp: '2023-05-20T10:35:00'
  },
  {
    id: 3,
    sender: 'team',
    content: 'We can schedule a demo for early next week. Would Tuesday at 2 PM work for you?',
    timestamp: '2023-05-20T10:40:00'
  }
];

const supportMessages: Message[] = [
  {
    id: 1,
    sender: 'team',
    content: 'Hello! How can we help you today with your AI implementation?',
    timestamp: '2023-05-19T14:15:00'
  },
  {
    id: 2,
    sender: 'client',
    content: "I'm having trouble configuring the API connection. Can you assist?",
    timestamp: '2023-05-19T14:20:00'
  },
  {
    id: 3,
    sender: 'team',
    content: "Absolutely! Could you provide more details about the error you're encountering?",
    timestamp: '2023-05-19T14:25:00'
  }
];

const MessagesPanel = () => {
  const [activeTab, setActiveTab] = useState('project');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState({
    project: projectMessages,
    support: supportMessages
  });

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg: Message = {
      id: Math.max(...messages[activeTab as 'project' | 'support'].map(m => m.id)) + 1,
      sender: 'client',
      content: newMessage,
      timestamp: new Date().toISOString()
    };
    
    setMessages({
      ...messages,
      [activeTab]: [...messages[activeTab as 'project' | 'support'], newMsg]
    });
    
    setNewMessage('');
    
    // Simulate response after a delay
    setTimeout(() => {
      const responseMsg: Message = {
        id: Math.max(...messages[activeTab as 'project' | 'support'].map(m => m.id)) + 2,
        sender: 'team',
        content: `Thanks for your message. A team member will respond shortly.`,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => ({
        ...prev,
        [activeTab]: [...prev[activeTab as 'project' | 'support'], responseMsg]
      }));
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col">
      <Tabs defaultValue="project" className="w-full h-full flex flex-col" onValueChange={setActiveTab}>
        <div className="border-b">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="project" className="data-[state=active]:bg-primary/10">Project Updates</TabsTrigger>
            <TabsTrigger value="support" className="data-[state=active]:bg-primary/10">Support</TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="project" className="flex-grow flex flex-col mt-0 data-[state=active]:h-full">
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {messages.project.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'client' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className={message.sender === 'client' ? 'bg-primary/20' : 'bg-gray-200'}>
                    <AvatarFallback>{message.sender === 'client' ? 'You' : 'HT'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <Card className={`${message.sender === 'client' ? 'bg-primary/10' : 'bg-gray-100'}`}>
                      <CardContent className="p-3">
                        <p>{message.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatTime(message.timestamp)}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t p-4">
            <form 
              className="flex items-center gap-2" 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              <Input 
                placeholder="Type a message..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </TabsContent>
        
        <TabsContent value="support" className="flex-grow flex flex-col mt-0 data-[state=active]:h-full">
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {messages.support.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'client' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className={message.sender === 'client' ? 'bg-primary/20' : 'bg-gray-200'}>
                    <AvatarFallback>{message.sender === 'client' ? 'You' : 'HS'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <Card className={`${message.sender === 'client' ? 'bg-primary/10' : 'bg-gray-100'}`}>
                      <CardContent className="p-3">
                        <p>{message.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatTime(message.timestamp)}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t p-4">
            <form 
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              <Input 
                placeholder="Type a message..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MessagesPanel;
