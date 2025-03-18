
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, Clock, HardDrive } from 'lucide-react';

type Project = {
  id: number;
  name: string;
  description: string;
  status: 'completed' | 'in_progress';
  progress: number;
  lastUpdated: string;
  deadline?: string;
};

const completedProjects: Project[] = [
  {
    id: 1,
    name: "Customer Support Bot",
    description: "AI agent for handling customer queries",
    status: "completed",
    progress: 100,
    lastUpdated: "2023-10-15",
  },
  {
    id: 2,
    name: "Sales Assistant",
    description: "Intelligent agent for qualifying leads",
    status: "completed",
    progress: 100,
    lastUpdated: "2023-11-22",
  },
  {
    id: 3,
    name: "Data Analysis Pipeline",
    description: "Automated data processing and insights generation",
    status: "completed",
    progress: 100,
    lastUpdated: "2023-12-05",
  },
];

const inProgressProjects: Project[] = [
  {
    id: 4,
    name: "HR Assistant Bot",
    description: "AI agent for handling employee inquiries",
    status: "in_progress",
    progress: 65,
    lastUpdated: "2024-04-10",
    deadline: "2024-05-15",
  },
  {
    id: 5,
    name: "Document Processing Agent",
    description: "Intelligent document parsing and data extraction",
    status: "in_progress",
    progress: 40,
    lastUpdated: "2024-04-18",
    deadline: "2024-05-25",
  },
];

const ProjectsPanel = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Your Projects</h2>
        <p className="text-muted-foreground">
          View all your AI agent projects and their current status
        </p>
      </div>

      <Tabs defaultValue="in-progress">
        <TabsList>
          <TabsTrigger value="in-progress" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            In Progress
            <Badge variant="secondary" className="ml-1">
              {inProgressProjects.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Completed
            <Badge variant="secondary" className="ml-1">
              {completedProjects.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="in-progress" className="pt-4">
          {inProgressProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
              <HardDrive className="h-10 w-10 text-muted-foreground/60" />
              <h3 className="mt-4 text-lg font-medium">No projects in progress</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                You don't have any projects currently in development.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {inProgressProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <CardTitle className="text-base">{project.name}</CardTitle>
                      <Badge variant="outline" className="ml-2 bg-primary/10 text-primary">
                        In Progress
                      </Badge>
                    </div>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      
                      <div className="pt-2 text-xs text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Last updated: {project.lastUpdated}</span>
                        </div>
                        {project.deadline && (
                          <div className="flex justify-between mt-1">
                            <span>Target completion: {project.deadline}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="pt-4">
          {completedProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
              <HardDrive className="h-10 w-10 text-muted-foreground/60" />
              <h3 className="mt-4 text-lg font-medium">No completed projects</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                You don't have any completed projects yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {completedProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <CardTitle className="text-base">{project.name}</CardTitle>
                      <Badge variant="outline" className="ml-2 bg-success/10 text-success">
                        Completed
                      </Badge>
                    </div>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="pt-2 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Completed on: {project.lastUpdated}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectsPanel;
