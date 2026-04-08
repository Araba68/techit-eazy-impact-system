'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { redirect } from 'next/navigation';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/FormInputs';
import toast from 'react-hot-toast';

interface Program {
  id: string;
  name: string;
}

export default function NewActivityPage() {
  const { status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    programId: searchParams.get('programId') || '',
    date: new Date().toISOString().split('T')[0],
    location: '',
    beneficiariesCount: '',
    fundsUsed: '',
    outcomes: '',
  });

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
        setIsFetching(false);
      }
    };

    if (status === 'authenticated') {
      fetchPrograms();
    }
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Create activity
      const activityResponse = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          programId: formData.programId,
          date: formData.date,
          location: formData.location,
        }),
      });

      if (!activityResponse.ok) throw new Error('Failed to create activity');

      const activity = await activityResponse.json();

      // Create metric if provided
      if (
        formData.beneficiariesCount ||
        formData.fundsUsed ||
        formData.outcomes
      ) {
        await fetch('/api/metrics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            activityId: activity.id,
            beneficiariesCount: parseInt(formData.beneficiariesCount) || 0,
            fundsUsed: parseFloat(formData.fundsUsed) || 0,
            outcomes: formData.outcomes,
          }),
        });
      }

      toast.success('Activity created successfully!');
      router.push('/dashboard/activities');
    } catch (error) {
      toast.error('Failed to create activity');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create Activity</h1>
          <p className="text-gray-500 mt-2">
            Record a new activity and its impact metrics
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Select
                label="Program"
                name="programId"
                value={formData.programId}
                onChange={handleChange}
                options={programs.map((p) => ({ value: p.id, label: p.name }))}
                required
              />

              <Input
                label="Activity Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Training Session"
                required
              />

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the activity"
                rows={4}
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Activity Date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Region"
                />
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Impact Metrics (Optional)
                </h3>

                <div className="space-y-4">
                  <Input
                    label="Beneficiaries Count"
                    type="number"
                    name="beneficiariesCount"
                    value={formData.beneficiariesCount}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                  />

                  <Input
                    label="Funds Used ($)"
                    type="number"
                    name="fundsUsed"
                    value={formData.fundsUsed}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />

                  <Textarea
                    label="Outcomes"
                    name="outcomes"
                    value={formData.outcomes}
                    onChange={handleChange}
                    placeholder="Describe the outcomes and impact"
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1"
                  isLoading={isLoading}
                >
                  Create Activity
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
