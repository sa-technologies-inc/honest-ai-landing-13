
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, MessageSquare, Clock, LayoutDashboard, FileCheck, ChevronRight, Users, BarChart4, Settings, CreditCard, PanelLeft, Sliders, Slack, MessageCircle } from 'lucide-react';
import IntegrationPanel from '@/components/dashboard/IntegrationPanel';
import ProjectsPanel from '@/components/dashboard/ProjectsPanel';
import MessagesPanel from '@/components/dashboard/MessagesPanel';
import BillingPanel from '@/components/dashboard/BillingPanel';
import TimesheetsPanel from '@/components/dashboard/TimesheetsPanel';
import { signOut } from '@/auth/clientAuth';
import { Helmet } from 'react-helmet-async';

const Dashboard = () => {
  const [activePanel, setActivePanel] = useState('projects');
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Honest AI Dashboard",
    "description": "Comprehensive dashboard for managing AI projects, monitoring performance, and accessing analytics",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser"
  };

  return (
    <>
      <Helmet>
        <title>Dashboard | AI Project Management & Analytics | Honest AI</title>
        <meta name="description" content="Access your AI project dashboard to monitor performance, track progress, and manage your AI solutions with comprehensive analytics and insights." />
        <meta name="keywords" content="AI dashboard, project management, AI analytics, performance monitoring, AI insights, project tracking, business intelligence" />
        
        <meta property="og:title" content="Dashboard | AI Project Management & Analytics | Honest AI" />
        <meta property="og:description" content="Access your AI project dashboard to monitor performance and track progress with comprehensive analytics." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.lovable.app/dashboard" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="noindex, nofollow" />
        <meta name="author" content="Honest AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center px-2 py-3">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>CP</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">Client Portal</span>
                  <span className="text-xs text-muted-foreground">Acme Inc.</span>
                </div>
              </div>
            </SidebarHeader>

            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Menu</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={activePanel === 'projects'}
                        tooltip="Projects"
                        onClick={() => setActivePanel('projects')}
                      >
                        <LayoutDashboard />
                        <span>Projects</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Teams"
                        onClick={() => navigate('/teams')}
                      >
                        <Users />
                        <span>Teams</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={activePanel === 'messages'}
                        tooltip="Messages"
                        onClick={() => setActivePanel('messages')}
                      >
                        <MessageSquare />
                        <span>Messages</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={activePanel === 'billing'}
                        tooltip="Billing"
                        onClick={() => setActivePanel('billing')}
                      >
                        <CreditCard />
                        <span>Billing</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={activePanel === 'timesheets'}
                        tooltip="Timesheets"
                        onClick={() => setActivePanel('timesheets')}
                      >
                        <Clock />
                        <span>Timesheets</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={activePanel === 'integrations'}
                        tooltip="Integrations"
                        onClick={() => setActivePanel('integrations')}
                      >
                        <Sliders />
                        <span>Integrations</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
              <div className="p-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Button>
              </div>
            </SidebarFooter>
          </Sidebar>

          <SidebarInset>
            <div className="flex h-14 items-center border-b px-4">
              <SidebarTrigger />
              <div className="ml-2 font-medium">
                {activePanel === 'projects' && 'Projects'}
                {activePanel === 'messages' && 'Messages'}
                {activePanel === 'billing' && 'Billing'}
                {activePanel === 'timesheets' && 'Timesheets'}
                {activePanel === 'integrations' && 'Integrations'}
              </div>
            </div>

            <div className="p-4">
              {activePanel === 'projects' && <ProjectsPanel />}
              {activePanel === 'messages' && <MessagesPanel />}
              {activePanel === 'billing' && <BillingPanel />}
              {activePanel === 'timesheets' && <TimesheetsPanel />}
              {activePanel === 'integrations' && <IntegrationPanel />}
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
};

export default Dashboard;
