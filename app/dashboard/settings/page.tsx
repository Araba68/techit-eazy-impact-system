'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input, Textarea } from '@/components/ui/FormInputs';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

interface OrganizationProfile {
  name: string;
  slug: string;
  description?: string;
  website?: string;
  country?: string;
  sector?: string;
  logo?: string;
}

export default function OrganizationSettingsPage() {
  const { status } = useSession();
  const [organization, setOrganization] = useState<OrganizationProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    website: '',
    country: '',
    sector: '',
    logo: '',
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>('');

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const response = await fetch('/api/organization');
        if (!response.ok) throw new Error('Failed to load organization');
        const data = await response.json();
        setOrganization(data.organization);
        setFormData({
          description: data.organization.description || '',
          website: data.organization.website || '',
          country: data.organization.country || '',
          sector: data.organization.sector || '',
          logo: data.organization.logo || '',
        });
        setLogoPreview(data.organization.logo || '');
      } catch (error) {
        toast.error((error as Error).message || 'Unable to load organization profile');
      } finally {
        setIsLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchOrganization();
    }
  }, [status]);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      let logoUrl = formData.logo;

      // Upload logo file if selected
      if (logoFile) {
        const formDataUpload = new FormData();
        formDataUpload.append('logo', logoFile);

        const uploadResponse = await fetch('/api/organization/upload-logo', {
          method: 'POST',
          body: formDataUpload,
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload logo');
        }

        const uploadData = await uploadResponse.json();
        logoUrl = uploadData.logoUrl;
      }

      const response = await fetch('/api/organization', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          logo: logoUrl,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to save organization profile');
      }

      setOrganization(data.organization);
      setLogoFile(null);
      toast.success('Organization profile updated successfully');
    } catch (error) {
      toast.error((error as Error).message || 'Unable to save organization profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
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
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-gray-900">Organization Settings</h1>
          <p className="text-gray-600">
            Add or update your organization's public information to make impact reporting more complete.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Organization Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Organization Name</p>
                <p className="font-semibold text-gray-900">{organization?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Organization Slug</p>
                <p className="font-semibold text-gray-900">{organization?.slug}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Public Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.org"
                  helperText="Optional link to your organization website"
                />
                <Input
                  label="Country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Country"
                />
                <Input
                  label="Sector"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  placeholder="Education, Health, Agriculture..."
                />
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Logo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  {logoPreview && (
                    <div className="mt-2">
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="h-16 w-16 object-cover rounded-lg border"
                      />
                    </div>
                  )}
                  <p className="text-gray-500 text-sm mt-1">
                    Upload a logo image (PNG, JPG, or GIF)
                  </p>
                </div>
              </div>

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Share a short description of your organization and mission"
              />

              <div className="flex justify-end">
                <Button type="submit" isLoading={isSaving} className="w-full sm:w-auto">
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
