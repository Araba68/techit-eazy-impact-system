'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentActivityList } from '@/components/dashboard/RecentActivityList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Users, BookOpen, Activity, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

interface DashboardData {
  totalPrograms: number;
  totalActivities: number;
  totalBeneficiaries: number;
  totalFundsUsed: number;
  programStats: {
    active: number;
    completed: number;
    paused: number;
  };
  activityStats: {
    pending: number;
    inProgress: number;
    completed: number;
  };
  recentActivities: any[];
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [organizationProfile, setOrganizationProfile] = useState<any>(null);
  const [showProfilePrompt, setShowProfilePrompt] = useState(false);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/dashboard/overview');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setDashboardData(data);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchOrganizationProfile = async () => {
      try {
        const response = await fetch('/api/organization');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setOrganizationProfile(data.organization);

        // Check if profile is incomplete
        const { description, website, country, sector, logo } = data.organization;
        const isProfileIncomplete = !description || !website || !country || !sector || !logo;
        setShowProfilePrompt(isProfileIncomplete);
      } catch (error) {
        console.error('Failed to load organization profile');
      }
    };

    if (session) {
      fetchDashboardData();
      fetchOrganizationProfile();
    }
  }, [session]);

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {(session?.user as any)?.name?.split(' ')[0]}!
          </h1>
          <p className="text-gray-500 mt-2">
            Here's your organization's impact overview
          </p>
        </div>

        {/* Profile Completion Prompt */}
        {showProfilePrompt && (
          <Card className="mb-8 border-l-4 border-l-primary-500 bg-primary-50">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-primary-900 mb-2">
                    Complete Your Organization Profile
                  </h3>
                  <p className="text-primary-700 mb-4">
                    Add your organization's description, website, country, sector, and logo to make your impact reporting more complete and professional.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="/dashboard/settings"
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm font-medium"
                    >
                      Complete Profile
                    </a>
                    <button
                      onClick={() => setShowProfilePrompt(false)}
                      className="px-4 py-2 text-primary-600 hover:text-primary-800 text-sm font-medium"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
                <div className="ml-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users size={24} className="text-primary-600" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Grid */}
        {dashboardData && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                label="Total Beneficiaries"
                value={dashboardData.totalBeneficiaries.toLocaleString()}
                icon={<Users size={32} />}
              />
              <StatCard
                label="Programs"
                value={dashboardData.totalPrograms}
                icon={<BookOpen size={32} />}
              />
              <StatCard
                label="Activities"
                value={dashboardData.totalActivities}
                icon={<Activity size={32} />}
              />
              <StatCard
                label="Funds Used"
                value={`$${dashboardData.totalFundsUsed.toLocaleString()}`}
                icon={<TrendingUp size={32} />}
              />
            </div>

            {/* Program Status Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Program Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Active</span>
                      <span className="font-semibold text-green-600">
                        {dashboardData.programStats.active}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Completed</span>
                      <span className="font-semibold text-blue-600">
                        {dashboardData.programStats.completed}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Paused</span>
                      <span className="font-semibold text-yellow-600">
                        {dashboardData.programStats.paused}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Activity Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Pending</span>
                      <span className="font-semibold text-gray-600">
                        {dashboardData.activityStats.pending}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">In Progress</span>
                      <span className="font-semibold text-blue-600">
                        {dashboardData.activityStats.inProgress}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Completed</span>
                      <span className="font-semibold text-green-600">
                        {dashboardData.activityStats.completed}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <a
                      href="/dashboard/programs/new"
                      className="block px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-center text-sm font-medium"
                    >
                      + New Program
                    </a>
                    <a
                      href="/dashboard/activities/new"
                      className="block px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 text-center text-sm font-medium"
                    >
                      + New Activity
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <div className="mb-8">
              <RecentActivityList activities={dashboardData.recentActivities} />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
