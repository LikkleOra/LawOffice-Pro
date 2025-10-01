'use client';
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { appointments } from '@/lib/placeholder-data';
import { PlusCircle } from 'lucide-react';

export default function AppointmentsPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Canceled':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingAppointments = appointments
    .filter((a) => a.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-2 grid auto-rows-max gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Appointment Calendar</CardTitle>
            <CardDescription>
              View and manage your scheduled appointments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upcoming</CardTitle>
                <CardDescription>Your next appointments.</CardDescription>
              </div>
              <Button size="sm" className="bg-accent hover:bg-accent/90">
                <PlusCircle className="mr-2 h-4 w-4" />
                Request
              </Button>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-3 rounded-lg border flex flex-col gap-2"
                >
                  <div className="flex justify-between items-start">
                    <div className="font-semibold">{apt.title}</div>
                    <Badge variant={getBadgeVariant(apt.status)}>
                      {apt.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {apt.clientName}
                  </div>
                  <div className="text-sm font-medium">
                    {apt.date.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No upcoming appointments.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
