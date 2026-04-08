'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';

interface Program {
  id: string;
  name: string;
  description?: string;
  status: string;
  activities: any[];
  createdAt: string;
}

export default function ProgramsPage() {
  const { status } = useSession();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await fetch('/api/programs');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPrograms(data);
      } catch (error) {
        toast.error('Failed to load programs');
      } finally {
        setIsLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchPrograms();
    }
  }, [status]);

  const handleDelete = async (programId: string) => {
    if (!confirm('Are you sure you want to delete this program?')) return;

    try {
      const response = await fetch(`/api/programs/${programId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete');
      setPrograms((prev) => prev.filter((p) => p.id !== programId));
      toast.success('Program deleted successfully');
    } catch (error) {
      toast.error('Failed to delete program');
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Programs</h1>
            <p className="text-gray-500 mt-2">
              Manage your organization's programs
            </p>
          </div>
          <Link href="/dashboard/programs/new">
            <Button>
              <Plus size={20} className="mr-2" />
              New Program
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading programs...</p>
            </div>
          </div>
        ) : programs.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 mb-4">No programs yet</p>
              <Link href="/dashboard/programs/new">
                <Button variant="primary">Create Your First Program</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <Card key={program.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="line-clamp-2">{program.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {program.description || 'No description'}
                  </p>
                  <div className="mb-4">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        program.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : program.status === 'completed'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {program.status.charAt(0).toUpperCase() +
                        program.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">
                    {program.activities.length} activities
                  </p>
                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/programs/${program.id}`}
                      className="flex-1"
                    >
                      <Button variant="secondary" className="w-full" size="sm">
                        View
                      </Button>
                    </Link>
                    <button
                      onClick={() => handleDelete(program.id)}
                      className="flex-1 px-3 py-1 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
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
