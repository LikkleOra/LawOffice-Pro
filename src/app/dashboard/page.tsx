'use client';
import {
  Briefcase,
  CalendarCheck,
  FileCheck2,
  Users,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <AdminDashboard />
    </div>
  );
}
