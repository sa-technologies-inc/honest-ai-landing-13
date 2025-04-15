
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

type Message = {
  id: string;
  content: string;
  sender: 'agency' | 'client';
  timestamp: Date;
  read: boolean;
};

type Contact = {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: Date;
  unreadCount: number;
};

const initialMessages: Message[] = [
  {
    id: '1',
    content: 'Hi there! I was looking at your AI consulting services and had a few questions about the 4-week delivery timeline.',
    sender: 'client',
    timestamp: new Date(2023, 5, 10, 14, 23),
    read: true,
  },
  {
    id: '2',
    content: "Hello! Thanks for reaching out. I'd be happy to discuss our 4-week delivery process. What specific questions do you have?",
    sender: 'agency',
    timestamp: new Date(2023, 5, 10, 14, 25),
    read: true,
  },
  {
    id: '3',
    content: "I'm wondering if that includes the integration with our existing systems? We have a custom CRM that we'd need the AI solution to work with.",
    sender: 'client',
    timestamp: new Date(2023, 5, 10, 14, 28),
    read: true,
  },
  {
    id: '4',
    content: "Yes, the 4-week timeline includes integration with your existing systems. We'll need some API documentation for your CRM, but our team has experience with most major platforms and custom solutions.",
    sender: 'agency',
    timestamp: new Date(2023, 5, 10, 14, 30),
    read: true,
  },
  {
    id: '5',
    content: 'That sounds promising. What about training? Do we need to provide our own data for the AI model?',
    sender: 'client',
    timestamp: new Date(2023, 5, 10, 14, 35),
    read: true,
  },
];

const currentContact: Contact = {
  id: '1',
  name: 'Sarah Johnson',
  avatar: '/avatars/client-1.png',
  status: 'online',
  unreadCount: 0,
};

const MessagesPanel = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'agency',
      timestamp: new Date(),
      read: false,
    };

    setMessages([...messages, message]);
    setNewMessage('');
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  const senderClassName = (sender: string): string => {
    if (sender === "agency") return "sender-agency";
    if (sender === "client") return "sender-client";
    return "";
  };

  return (
    <div className="flex flex-col h-full border rounded-lg overflow-hidden bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={currentContact.avatar} />
            <AvatarFallback>{currentContact.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">{currentContact.name}</h3>
            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${
                currentContact.status === 'online' ? 'bg-green-500' : 
                currentContact.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
              }`}></div>
              <span className="text-xs text-muted-foreground capitalize">{currentContact.status}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Call</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Video className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Video Call</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Profile</DropdownMenuItem>
              <DropdownMenuItem>Search in Conversation</DropdownMenuItem>
              <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Block Contact</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => {
            const showDate = index === 0 || 
              formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp);
            
            return (
              <React.Fragment key={message.id}>
                {showDate && (
                  <div className="flex justify-center my-4">
                    <span className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                      {formatDate(message.timestamp)}
                    </span>
                  </div>
                )}
                <div className={`flex ${message.sender === 'agency' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] ${senderClassName(message.sender)}`}>
                    <div className={`p-3 rounded-lg ${
                      message.sender === 'agency' 
                        ? 'bg-primary text-primary-foreground rounded-br-none' 
                        : 'bg-muted rounded-bl-none'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                    <div className={`flex items-center mt-1 text-xs text-muted-foreground ${
                      message.sender === 'agency' ? 'justify-end' : 'justify-start'
                    }`}>
                      <span>{formatTime(message.timestamp)}</span>
                      {message.sender === 'agency' && (
                        <span className="ml-1">{message.read ? '✓✓' : '✓'}</span>
                      )}
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            ref={inputRef}
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1"
          />
          <Button size="icon" onClick={handleSendMessage} disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MessagesPanel;
