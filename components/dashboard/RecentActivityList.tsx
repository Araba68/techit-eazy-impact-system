'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';

interface ActivityItem {
  id: string;
  title: string;
  description?: string;
  date: Date;
  location?: string;
  status: string;
  program?: { name: string };
}

interface RecentActivityListProps {
  activities: ActivityItem[];
}

export function RecentActivityList({ activities }: RecentActivityListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No activities yet. Create your first activity!
          </p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <Link
                key={activity.id}
                href={`/dashboard/activities/${activity.id}`}
                className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {activity.program?.name} • {formatDate(new Date(activity.date))}
                  </p>
                  {activity.location && (
                    <p className="text-sm text-gray-500">{activity.location}</p>
                  )}
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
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
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
