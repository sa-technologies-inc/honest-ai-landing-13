
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { LogOut, Users, LayoutDashboard, MessageSquare, CreditCard, Clock, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import TeamsPanel from '@/components/teams/TeamsPanel';
import { signOut } from '@/auth/clientAuth';

const Teams = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
  };

  return (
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
  );
};

export default Teams;
