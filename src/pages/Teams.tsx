
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { LogOut, Users, LayoutDashboard, MessageSquare, CreditCard, Clock, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import TeamsPanel from '@/components/teams/TeamsPanel';
import { signOut } from '@/auth/clientAuth';
import { Helmet } from 'react-helmet-async';

const Teams = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Our Team | Honest AI",
    "description": "Meet the expert team behind Honest AI's innovative AI solutions and enterprise transformations",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app",
      "description": "Expert team delivering cutting-edge AI solutions for enterprises"
    }
  };

  return (
    <>
      <Helmet>
        <title>Our Team | AI Experts & Industry Leaders | Honest AI</title>
        <meta name="description" content="Meet the expert team behind Honest AI's innovative AI solutions. Experienced professionals delivering cutting-edge AI transformations for enterprises worldwide." />
        <meta name="keywords" content="AI team, AI experts, artificial intelligence professionals, AI consultants, technology leaders, AI specialists, enterprise AI team" />
        
        <meta property="og:title" content="Our Team | AI Experts & Industry Leaders | Honest AI" />
        <meta property="og:description" content="Meet the expert team behind Honest AI's innovative AI solutions and enterprise transformations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.lovable.app/teams" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Team | Honest AI" />
        <meta name="twitter:description" content="Meet the expert team behind Honest AI's innovative AI solutions." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://honestai.lovable.app/teams" />
        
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
                        tooltip="Projects"
                        onClick={() => navigate('/dashboard')}
                      >
                        <LayoutDashboard />
                        <span>Projects</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Teams"
                        isActive={true}
                        onClick={() => navigate('/teams')}
                      >
                        <Users />
                        <span>Teams</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Messages"
                        onClick={() => navigate('/dashboard')}
                      >
                        <MessageSquare />
                        <span>Messages</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Billing"
                        onClick={() => navigate('/dashboard')}
                      >
                        <CreditCard />
                        <span>Billing</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Timesheets"
                        onClick={() => navigate('/dashboard')}
                      >
                        <Clock />
                        <span>Timesheets</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        tooltip="Integrations"
                        onClick={() => navigate('/dashboard')}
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
                Teams
              </div>
            </div>

            <div className="p-4">
              <TeamsPanel />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
};

export default Teams;
