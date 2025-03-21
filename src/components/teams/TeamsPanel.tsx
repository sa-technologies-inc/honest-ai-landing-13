
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserPlus, Users, UserMinus, Edit, Trash, UserCheck, Mail, UserCog } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type TeamMember = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'member' | 'guest';
  avatar?: string;
};

type Team = {
  id: number;
  name: string;
  description: string;
  members: TeamMember[];
  createdAt: string;
};

const TeamsPanel = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('my-teams');
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false);
  const [isInviteMemberOpen, setIsInviteMemberOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamDescription, setNewTeamDescription] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  
  // Sample data
  const [teams, setTeams] = useState<Team[]>([
    {
      id: 1,
      name: 'Product Development',
      description: 'Main product development team working on the AI assistant',
      members: [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', avatar: '/placeholder.svg' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'member' },
        { id: 3, name: 'Mark Wilson', email: 'mark@example.com', role: 'member' },
      ],
      createdAt: '2023-11-15',
    },
    {
      id: 2,
      name: 'Marketing',
      description: 'Team responsible for marketing campaigns and content',
      members: [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'member', avatar: '/placeholder.svg' },
        { id: 4, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
        { id: 5, name: 'Bob Brown', email: 'bob@example.com', role: 'member' },
      ],
      createdAt: '2023-12-10',
    },
  ]);

  const handleCreateTeam = () => {
    if (!newTeamName.trim()) {
      toast({
        title: "Required Field",
        description: "Team name is required",
        variant: "destructive",
      });
      return;
    }

    const newTeam: Team = {
      id: teams.length + 1,
      name: newTeamName,
      description: newTeamDescription,
      members: [{ id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', avatar: '/placeholder.svg' }],
      createdAt: new Date().toISOString().split('T')[0],
    };

    setTeams([...teams, newTeam]);
    setNewTeamName('');
    setNewTeamDescription('');
    setIsCreateTeamOpen(false);

    toast({
      title: "Team Created",
      description: `${newTeam.name} has been created successfully`,
    });
  };

  const handleInviteMember = () => {
    if (!inviteEmail.trim() || !selectedTeam) {
      toast({
        title: "Required Field",
        description: "Email address is required",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Invitation Sent",
      description: `Invitation sent to ${inviteEmail}`,
    });

    setInviteEmail('');
    setIsInviteMemberOpen(false);
  };

  const handleRemoveMember = (teamId: number, memberId: number) => {
    setTeams(teams.map(team => {
      if (team.id === teamId) {
        return {
          ...team,
          members: team.members.filter(member => member.id !== memberId)
        };
      }
      return team;
    }));

    toast({
      title: "Member Removed",
      description: "Team member has been removed",
    });
  };

  const handleDeleteTeam = (teamId: number) => {
    setTeams(teams.filter(team => team.id !== teamId));

    toast({
      title: "Team Deleted",
      description: "Team has been deleted",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Teams</h2>
          <p className="text-muted-foreground">
            Manage your teams and team members
          </p>
        </div>
        <Button onClick={() => setIsCreateTeamOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Create Team
        </Button>
      </div>

      <Tabs defaultValue="my-teams" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="my-teams" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            My Teams
            <Badge variant="secondary" className="ml-1">
              {teams.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="invitations" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Invitations
            <Badge variant="secondary" className="ml-1">
              0
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-teams" className="pt-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => (
              <Card key={team.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>{team.name}</span>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDeleteTeam(team.id)}>
                        <Trash className="h-4 w-4 text-destructive" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription>{team.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Members ({team.members.length})</div>
                    <ScrollArea className="h-24 rounded-md border">
                      <div className="p-2 space-y-2">
                        {team.members.map((member) => {
                          const isAdmin = member.role === 'admin';
                          return (
                            <div key={member.id} className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Avatar className="h-7 w-7">
                                  <AvatarImage src={member.avatar} />
                                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="text-sm font-medium flex items-center">
                                    {member.name}
                                    {isAdmin && (
                                      <Badge variant="outline" className="ml-2 text-xs py-0 h-4 bg-primary/10 text-primary">
                                        Admin
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-xs text-muted-foreground">{member.email}</div>
                                </div>
                              </div>
                              {!isAdmin && (
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-6 w-6" 
                                  onClick={() => handleRemoveMember(team.id, member.id)}
                                >
                                  <UserMinus className="h-3 w-3 text-muted-foreground" />
                                </Button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-center"
                    onClick={() => {
                      setSelectedTeam(team);
                      setIsInviteMemberOpen(true);
                    }}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    Invite Member
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="invitations" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Invitations</CardTitle>
              <CardDescription>
                You have no pending invitations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Mail className="h-10 w-10 text-muted-foreground/60 mb-4" />
                <p className="text-sm text-muted-foreground">
                  When you're invited to join a team, the invitation will appear here
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Team Dialog */}
      <Dialog open={isCreateTeamOpen} onOpenChange={setIsCreateTeamOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a New Team</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new team. You'll be added as an admin automatically.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="team-name">Team Name *</Label>
              <Input 
                id="team-name" 
                placeholder="Enter team name" 
                value={newTeamName}
                onChange={(e) => setNewTeamName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="team-description">Description</Label>
              <Input 
                id="team-description" 
                placeholder="Briefly describe the team's purpose" 
                value={newTeamDescription}
                onChange={(e) => setNewTeamDescription(e.target.value)}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateTeamOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateTeam}>Create Team</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Invite Member Dialog */}
      <Dialog open={isInviteMemberOpen} onOpenChange={setIsInviteMemberOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>
              {selectedTeam ? `Invite a new member to join ${selectedTeam.name}` : "Invite a new member to your team"}
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input 
                id="email" 
                placeholder="Enter email address" 
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <select 
                id="role" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="member">Member</option>
                <option value="guest">Guest</option>
              </select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsInviteMemberOpen(false)}>Cancel</Button>
            <Button onClick={handleInviteMember}>Send Invitation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeamsPanel;
