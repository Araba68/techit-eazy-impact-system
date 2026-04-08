'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Users, BookOpen, Activity, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

interface ImpactData {
  organization: {
    name: string;
    description?: string;
    logo?: string;
    website?: string;
  };
  stats: {
    totalBeneficiaries: number;
    totalFundsUsed: number;
    totalPrograms: number;
    totalActivities: number;
  };
  highlights: Array<{
    title: string;
    description?: string;
    date: string;
    location?: string;
  }>;
  regionStats: Record<string, number>;
}

export default function PublicImpactPage() {
  const params = useParams();
  const organizationSlug = params?.organizationSlug as string | undefined;
  const [impactData, setImpactData] = useState<ImpactData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchImpactData = async () => {
      try {
        const response = await fetch(
          `/api/public/impact/${organizationSlug}`
        );
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setImpactData(data);
      } catch (error) {
        toast.error('Organization not found');
      } finally {
        setIsLoading(false);
      }
    };

    if (!organizationSlug) return;
    fetchImpactData();
  }, [organizationSlug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading impact data...</p>
        </div>
      </div>
    );
  }

  if (!impactData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Organization not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Header */}
      <header className="bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          {impactData.organization.logo && (
            <img
              src={impactData.organization.logo}
              alt={impactData.organization.name}
              className="h-12 mb-4"
            />
          )}
          <h1 className="text-4xl font-bold">{impactData.organization.name}</h1>
          {impactData.organization.description && (
            <p className="text-gray-300 mt-3 text-lg">
              {impactData.organization.description}
            </p>
          )}
          {impactData.organization.website && (
            <a
              href={impactData.organization.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-300 hover:text-primary-200 mt-4 inline-block"
            >
              {impactData.organization.website}
            </a>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Key Stats */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-primary-600 mb-3 flex justify-center">
                  <Users size={32} />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {impactData.stats.totalBeneficiaries.toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm mt-2">Beneficiaries Reached</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-green-600 mb-3 flex justify-center">
                  <BookOpen size={32} />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {impactData.stats.totalPrograms}
                </p>
                <p className="text-gray-500 text-sm mt-2">Active Programs</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-blue-600 mb-3 flex justify-center">
                  <Activity size={32} />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {impactData.stats.totalActivities}
                </p>
                <p className="text-gray-500 text-sm mt-2">Activities Done</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-yellow-600 mb-3 flex justify-center">
                  <TrendingUp size={32} />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  ${impactData.stats.totalFundsUsed.toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm mt-2">Funds Deployed</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recent Highlights */}
        {impactData.highlights.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Recent Highlights
            </h2>
            <div className="space-y-4">
              {impactData.highlights.map((highlight, idx) => (
                <Card key={idx}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">
                      {highlight.title}
                    </h3>
                    {highlight.description && (
                      <p className="text-gray-600 mb-3">{highlight.description}</p>
                    )}
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{formatDate(new Date(highlight.date))}</span>
                      {highlight.location && <span>{highlight.location}</span>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Geographic Distribution */}
        {Object.keys(impactData.regionStats).length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Geographic Reach
            </h2>
            <Card>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(impactData.regionStats).map(([region, count]) => (
                    <div key={region} className="flex justify-between items-center">
                      <span className="text-gray-700">{region}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-48 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{
                              width: `${
                                (count /
                                  Math.max(...Object.values(impactData.regionStats))) *
                                100
                              }%`,
                            }}
                          ></div>
                        </div>
                        <span className="font-semibold text-gray-900 w-12">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8 mt-12 text-center text-gray-500 text-sm">
          <p>
            This is the public impact page for {impactData.organization.name}
          </p>
          <p className="mt-2">
            Data aggregated from {impactData.stats.totalActivities} activities
            across {impactData.stats.totalPrograms} programs
          </p>
        </footer>
      </main>
    </div>
  );
}
