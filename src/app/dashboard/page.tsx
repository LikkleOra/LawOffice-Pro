'use client';
import {
  Briefcase,
  CalendarCheck,
  FileCheck2,
  MessageSquarePlus,
  Scale,
  Users,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  appointments,
  cases,
  documents,
  recentActivities,
} from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser } from '@/firebase';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

const AdminDashboard = () => (
  <>
    <div className="flex items-center">
      <h1 className="text-lg font-semibold md:text-2xl font-headline">
        Admin Dashboard
      </h1>
    </div>
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
          <Briefcase className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{cases.filter(c => c.status === 'In Progress' || c.status === 'Open').length}</div>
          <p className="text-xs text-muted-foreground">+20% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Upcoming Appointments
          </CardTitle>
          <CalendarCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{appointments.filter(a => a.status === 'Confirmed').length}</div>
          <p className="text-xs text-muted-foreground">+15 this week</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Documents to Review</CardTitle>
          <FileCheck2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{documents.filter(d => d.status === 'Pending Review').length}</div>
          <p className="text-xs text-muted-foreground">+10 since yesterday</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Users</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">100</div>
          <p className="text-xs text-muted-foreground">90 Clients, 9 Lawyers</p>
        </CardContent>
      </Card>
    </div>
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <Card className="xl:col-span-2">
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              An overview of recent actions from you and your clients.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity, index) => {
                const userAvatar = PlaceHolderImages.find(p => p.id === `user-avatar-${(index % 4) + 2}`);
                return (
                <TableRow key={index}>
                  <TableCell>
                    <div className="font-medium flex items-center gap-2">
                       <Avatar className="h-6 w-6">
                         {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={activity.user} data-ai-hint={userAvatar.imageHint} />}
                         <AvatarFallback>{activity.user.substring(0,2)}</AvatarFallback>
                       </Avatar>
                      {activity.user}
                    </div>
                  </TableCell>
                  <TableCell>
                    {activity.action} <span className="font-medium text-primary">{activity.document}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    {activity.time}
                  </TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Deadlines</CardTitle>
          <CardDescription>
            You have {cases.filter(c => c.deadline && new Date(c.deadline) > new Date()).length} cases with approaching deadlines.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-8">
          {cases.filter(c => c.deadline && new Date(c.deadline) > new Date()).slice(0, 4).map(c => (
            <div key={c.id} className="flex items-center gap-4">
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  {c.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {c.clientName}
                </p>
              </div>
              <div className="ml-auto font-medium text-destructive">{new Date(c.deadline!).toLocaleDateString()}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </>
);

const LawyerDashboard = () => {
  const lawyerName = 'David Cohen'; // Example Lawyer
  const lawyerCases = cases.filter(c => c.lawyer === lawyerName);
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Lawyer Dashboard
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Active Cases</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lawyerCases.filter(c => c.status === 'In Progress' || c.status === 'Open').length}</div>
            <p className="text-xs text-muted-foreground">You are assigned to {lawyerCases.length} cases.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              My Upcoming Appointments
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(appointments.filter(a => a.status === 'Confirmed').length / 9)}</div>
             <p className="text-xs text-muted-foreground">~{Math.ceil(appointments.length / 9)} per lawyer this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Pending Documents</CardTitle>
            <FileCheck2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{documents.filter(d => lawyerCases.some(c => c.id === d.caseId) && d.status === 'Pending Review').length}</div>
            <p className="text-xs text-muted-foreground">Across your cases</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9</div>
            <p className="text-xs text-muted-foreground">Lawyers in the firm</p>
          </CardContent>
        </Card>
      </div>
      <Card>
          <CardHeader>
            <CardTitle>My Deadlines</CardTitle>
            <CardDescription>
              You have {lawyerCases.filter(c => c.deadline && new Date(c.deadline) > new Date()).length} cases with approaching deadlines.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-8">
            {lawyerCases.filter(c => c.deadline && new Date(c.deadline) > new Date()).slice(0, 5).map(c => (
              <div key={c.id} className="flex items-center gap-4">
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">
                    {c.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {c.clientName}
                  </p>
                </div>
                <div className="ml-auto font-medium text-destructive">{new Date(c.deadline!).toLocaleDateString()}</div>
              </div>
            ))}
          </CardContent>
        </Card>
    </>
  );
};

const ClientDashboard = () => {
  const { userProfile } = useUser();
  const clientName = userProfile?.fullName || 'Client';
  // This part will need to be updated to fetch real client data
  const clientCase = cases.find(c => c.clientName === 'Client #1');
  const clientDocuments = documents.filter(d => d.caseId === clientCase?.id);

  if (!clientCase) {
    return <p>Loading your case details...</p>;
  }

  return (
    <>
       <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Welcome, {clientName}
        </h1>
      </div>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>My Case: {clientCase.title}</span>
               <Badge variant="secondary">{clientCase.status}</Badge>
            </CardTitle>
            <CardDescription>Last updated on {formatDate(clientCase.lastUpdate)}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Case Type:</span>
              <span>{clientCase.caseType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Assigned Lawyer:</span>
              <span>{clientCase.lawyer}</span>
            </div>
             <p>This is where a summary or key details of the case would be displayed for the client.</p>
             <Button>Contact your Lawyer</Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>My Documents</CardTitle>
            <CardDescription>You have {clientDocuments.length} document(s) related to your case.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {clientDocuments.map(doc => (
                <li key={doc.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
                  <span>{doc.name}</span>
                  <Badge variant="outline">{doc.status}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default function Dashboard() {
  const { userProfile } = useUser();
  
  const renderDashboard = () => {
    switch (userProfile?.role) {
      case 'Admin':
        return <AdminDashboard />;
      case 'Lawyer':
        return <LawyerDashboard />;
      case 'Client':
        return <ClientDashboard />;
      default:
        // Show a loading state or a default dashboard while the profile is loading
        return (
          <div className="flex flex-col gap-6">
            <Skeleton className="h-8 w-1/3" />
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </div>
            <Skeleton className="h-64" />
          </div>
        );
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {renderDashboard()}
    </div>
  );
}
