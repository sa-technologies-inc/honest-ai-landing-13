
import { useState } from 'react';
import { Clock, Calendar, User, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface TimeEntry {
  id: string;
  date: string;
  developer: string;
  task: string;
  hours: number;
  project: string;
}

const demoTimeEntries: TimeEntry[] = [
  {
    id: 'T001',
    date: '2023-07-01',
    developer: 'Alex Johnson',
    task: 'Backend API development',
    hours: 6.5,
    project: 'AI Chatbot'
  },
  {
    id: 'T002',
    date: '2023-07-02',
    developer: 'Sarah Chen',
    task: 'Frontend UI implementation',
    hours: 8,
    project: 'AI Chatbot'
  },
  {
    id: 'T003',
    date: '2023-07-03',
    developer: 'Mohamed Ali',
    task: 'Natural language processing',
    hours: 7.5,
    project: 'AI Chatbot'
  },
  {
    id: 'T004',
    date: '2023-07-04',
    developer: 'Alex Johnson',
    task: 'Testing and debugging',
    hours: 5,
    project: 'AI Chatbot'
  },
  {
    id: 'T005',
    date: '2023-07-05',
    developer: 'Sarah Chen',
    task: 'Integration with external systems',
    hours: 6,
    project: 'AI Chatbot'
  }
];

const TimesheetsPanel = () => {
  const [timeEntries] = useState<TimeEntry[]>(demoTimeEntries);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | null>(null);

  const totalHours = timeEntries
    .filter(entry => 
      (!selectedProject || entry.project === selectedProject) &&
      (!selectedDeveloper || entry.developer === selectedDeveloper) &&
      (entry.task.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.developer.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .reduce((total, entry) => total + entry.hours, 0);

  const uniqueProjects = Array.from(new Set(timeEntries.map(entry => entry.project)));
  const uniqueDevelopers = Array.from(new Set(timeEntries.map(entry => entry.developer)));

  const filteredEntries = timeEntries.filter(entry => 
    (!selectedProject || entry.project === selectedProject) &&
    (!selectedDeveloper || entry.developer === selectedDeveloper) &&
    (entry.task.toLowerCase().includes(searchQuery.toLowerCase()) ||
     entry.developer.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground mt-1">Hours tracked this period</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueDevelopers.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Working on your projects</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueProjects.length}</div>
            <p className="text-xs text-muted-foreground mt-1">In development</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks or developers..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Project</h4>
                  <Select 
                    value={selectedProject || ''} 
                    onValueChange={(value) => setSelectedProject(value || null)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Projects" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Projects</SelectItem>
                      {uniqueProjects.map((project) => (
                        <SelectItem key={project} value={project}>
                          {project}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Developer</h4>
                  <Select 
                    value={selectedDeveloper || ''} 
                    onValueChange={(value) => setSelectedDeveloper(value || null)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Developers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Developers</SelectItem>
                      {uniqueDevelopers.map((developer) => (
                        <SelectItem key={developer} value={developer}>
                          {developer}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedProject(null);
                    setSelectedDeveloper(null);
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                This Month
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                This Week
              </DropdownMenuItem>
              <DropdownMenuItem>
                This Month
              </DropdownMenuItem>
              <DropdownMenuItem>
                Last Month
              </DropdownMenuItem>
              <DropdownMenuItem>
                Last Quarter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Time Entries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Timesheet Entries</CardTitle>
          <CardDescription>Review developer time spent on your projects.</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredEntries.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Developer</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead className="text-right">Hours</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {entry.developer}
                      </div>
                    </TableCell>
                    <TableCell>{entry.task}</TableCell>
                    <TableCell>{entry.project}</TableCell>
                    <TableCell className="text-right">{entry.hours.toFixed(1)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              No time entries match your filters. Try adjusting your search criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TimesheetsPanel;
