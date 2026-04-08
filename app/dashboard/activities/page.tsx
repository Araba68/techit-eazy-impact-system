'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

interface Activity {
  id: string;
  title: string;
  description?: string;
  date: string;
  location?: string;
  status: string;
  program?: { name: string };
}

export default function ActivitiesPage() {
  const { status } = useSession();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch('/api/activities');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setActivities(data.sort((a: Activity, b: Activity) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
      } catch (error) {
        toast.error('Failed to load activities');
      } finally {
        setIsLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchActivities();
    }
  }, [status]);

  const handleDelete = async (activityId: string) => {
    if (!confirm('Are you sure you want to delete this activity?')) return;

    try {
      const response = await fetch(`/api/activities/${activityId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete');
      setActivities((prev) => prev.filter((a) => a.id !== activityId));
      toast.success('Activity deleted successfully');
    } catch (error) {
      toast.error('Failed to delete activity');
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
            <p className="text-gray-500 mt-2">
              Track all activities across your programs
            </p>
          </div>
          <Link href="/dashboard/activities/new">
            <Button>
              <Plus size={20} className="mr-2" />
              New Activity
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading activities...</p>
            </div>
          </div>
        ) : activities.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 mb-4">No activities yet</p>
              <Link href="/dashboard/activities/new">
                <Button variant="primary">Create Your First Activity</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <Card key={activity.id} className="hover:shadow-md transition-shadow">
                <CardContent className="flex items-start justify-between p-6">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {activity.title}
                    </h3>
                    {activity.program && (
                      <p className="text-sm text-gray-500 mt-1">
                        {activity.program.name}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 mt-2">
                      {formatDate(new Date(activity.date))}
                      {activity.location && ` • ${activity.location}`}
                    </p>
                    {activity.description && (
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {activity.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${
                        activity.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : activity.status === 'in_progress'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {activity.status === 'in_progress'
                        ? 'In Progress'
                        : activity.status.charAt(0).toUpperCase() +
                          activity.status.slice(1)}
                    </span>
                    <Link href={`/dashboard/activities/${activity.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                    <button
                      onClick={() => handleDelete(activity.id)}
                      className="px-3 py-1 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
