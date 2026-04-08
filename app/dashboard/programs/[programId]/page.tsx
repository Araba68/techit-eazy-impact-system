'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect, useParams } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

interface Activity {
  id: string;
  title: string;
  description?: string;
  date: string;
  location?: string;
  status: string;
}

interface Program {
  id: string;
  name: string;
  description?: string;
  status: string;
  activities: Activity[];
  startDate?: string;
  endDate?: string;
}

export default function ProgramDetailPage() {
  const params = useParams();
  const programId = params?.programId as string | undefined;
  const { status } = useSession();
  const [program, setProgram] = useState<Program | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchProgram = async () => {
      try {
        const response = await fetch(`/api/programs/${programId}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setProgram(data);
      } catch (error) {
        toast.error('Failed to load program');
      } finally {
        setIsLoading(false);
      }
    };

    if (!programId || status !== 'authenticated') return;

    fetchProgram();
  }, [status, programId]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!program) {
    return (
      <DashboardLayout>
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500">Program not found</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/dashboard/programs"
          className="flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Programs
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{program.name}</h1>
          <p className="text-gray-500 mt-2">{program.description}</p>
          <div className="mt-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                program.status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : program.status === 'completed'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {program.status.charAt(0).toUpperCase() + program.status.slice(1)}
            </span>
          </div>
        </div>

        {(program.startDate || program.endDate) && (
          <Card className="mb-8">
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {program.startDate && (
                  <div>
                    <p className="text-sm text-gray-500">Start Date</p>
                    <p className="font-semibold">
                      {formatDate(new Date(program.startDate))}
                    </p>
                  </div>
                )}
                {program.endDate && (
                  <div>
                    <p className="text-sm text-gray-500">End Date</p>
                    <p className="font-semibold">
                      {formatDate(new Date(program.endDate))}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Activities</h2>
          <Link href={`/dashboard/activities/new?programId=${program.id}`}>
            <Button>
              <Plus size={20} className="mr-2" />
              Add Activity
            </Button>
          </Link>
        </div>

        {program.activities.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 mb-4">No activities yet</p>
              <Link href={`/dashboard/activities/new?programId=${program.id}`}>
                <Button variant="primary">Add First Activity</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {program.activities.map((activity) => (
              <Card key={activity.id}>
                <CardContent className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {formatDate(new Date(activity.date))}
                    </p>
                    {activity.location && (
                      <p className="text-sm text-gray-500">{activity.location}</p>
                    )}
                  </div>
                  <Link href={`/dashboard/activities/${activity.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
