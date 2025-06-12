
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { LogOut, Users, LayoutDashboard, MessageSquare, CreditCard, Clock, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import TeamsPanel from '@/components/teams/TeamsPanel';
import { signOut } from '@/auth/clientAuth';
import { useEffect } from 'react';

const Teams = () => {
  const navigate = useNavigate();

  // Debug: Log when meta tags should be updated
  useEffect(() => {
    console.log('Teams page mounted, React Helmet should update meta tags now');
    
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('Teams page - Current title:', title);
      console.log('Teams page - Current meta description:', description);
      console.log('Teams page - Current OG title:', ogTitle);
      console.log('Teams page - Current OG image:', ogImage);
    }, 100);
  }, []);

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
      "url": "https://www.honestai.us",
      "description": "Expert team delivering cutting-edge AI solutions for enterprises"
    }
  };

  return (
    <>
      <Helmet prioritizeSeoTags>
        <title>Our Team | AI Experts & Industry Leaders | Honest AI</title>
        <meta name="description" content="Meet the expert team behind Honest AI's innovative AI solutions. Experienced professionals delivering cutting-edge AI transformations for enterprises worldwide with proven track record." />
        <meta name="keywords" content="AI team, AI experts, artificial intelligence professionals, AI consultants, technology leaders, AI specialists, enterprise AI team, machine learning experts" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        
        <link rel="canonical" href="https://www.honestai.us/teams" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Our Team | AI Experts & Industry Leaders | Honest AI" />
        <meta property="og:description" content="Meet the expert team behind Honest AI's innovative AI solutions and enterprise transformations. Experienced professionals with proven track record." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/teams" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI Team - AI experts and industry leaders" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Our Team | AI Experts & Industry Leaders | Honest AI" />
        <meta name="twitter:description" content="Meet the expert team behind Honest AI's innovative AI solutions and enterprise transformations." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Honest AI Team" />
        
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
