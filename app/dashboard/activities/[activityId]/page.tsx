'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect, useParams } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

interface Metric {
  id: string;
  beneficiariesCount: number;
  fundsUsed?: number;
  outcomes?: string;
  region?: string;
}

interface Activity {
  id: string;
  title: string;
  description?: string;
  date: string;
  location?: string;
  status: string;
  program?: { name: string };
  metrics: Metric[];
}

export default function ActivityDetailPage() {
  const params = useParams();
  const activityId = params?.activityId as string | undefined;
  const { status } = useSession();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const response = await fetch(`/api/activities/${activityId}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setActivity(data);
      } catch (error) {
        toast.error('Failed to load activity');
      } finally {
        setIsLoading(false);
      }
    };

    if (!activityId || status !== 'authenticated') return;

    fetchActivity();
  }, [status, activityId]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (!activity) {
    return (
      <DashboardLayout>
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500">Activity not found</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  const totalBeneficiaries = activity.metrics.reduce(
    (sum, m) => sum + m.beneficiariesCount,
    0
  );
  const totalFunds = activity.metrics.reduce(
    (sum, m) => sum + (m.fundsUsed || 0),
    0
  );

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/dashboard/activities"
          className="flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Activities
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{activity.title}</h1>
          {activity.program && (
            <p className="text-gray-500 mt-2">{activity.program.name}</p>
          )}
          <div className="mt-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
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
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Activity Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">
                  {formatDate(new Date(activity.date))}
                </p>
              </div>
              {activity.location && (
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold">{activity.location}</p>
                </div>
              )}
              {activity.description && (
                <div>
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="text-sm">{activity.description}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Impact Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Total Beneficiaries</p>
                <p className="font-semibold text-2xl text-primary-600">
                  {totalBeneficiaries}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Funds Used</p>
                <p className="font-semibold text-lg">
                  ${totalFunds.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {activity.metrics.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activity.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="border border-gray-200 p-4 rounded-lg"
                  >
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Beneficiaries</p>
                        <p className="font-semibold">
                          {metric.beneficiariesCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Funds Used</p>
                        <p className="font-semibold">
                          ${metric.fundsUsed?.toLocaleString()}
                        </p>
                      </div>
                      {metric.region && (
                        <div>
                          <p className="text-sm text-gray-500">Region</p>
                          <p className="font-semibold">{metric.region}</p>
                        </div>
                      )}
                    </div>
                    {metric.outcomes && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm text-gray-500">Outcomes</p>
                        <p className="text-sm mt-1">{metric.outcomes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
