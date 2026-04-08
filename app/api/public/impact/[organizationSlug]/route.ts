import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { organizationSlug: string } }
) {
  try {
    const { organizationSlug } = params;

    // Get organization by slug
    const organization = await db.organization.findUnique({
      where: { slug: organizationSlug },
    });

    if (!organization) {
      return NextResponse.json(
        { error: 'Organization not found' },
        { status: 404 }
      );
    }

    // Get aggregated metrics (only published data)
    const programs = await db.program.findMany({
      where: { organizationId: organization.id, status: 'active' },
    });

    const activities = await db.activity.findMany({
      where: { organizationId: organization.id },
      orderBy: { date: 'desc' },
      take: 10,
    });

    const metrics = await db.metric.findMany({
      where: { organizationId: organization.id },
    });

    // Calculate aggregates
    const totalBeneficiaries = metrics.reduce(
      (sum, m) => sum + (m.beneficiariesCount || 0),
      0
    );

    const totalFundsUsed = metrics.reduce(
      (sum, m) => sum + (m.fundsUsed || 0),
      0
    );

    // Get beneficiaries by region
    const regionStats = activities.reduce(
      (acc: any, activity) => {
        const region = activity.location || 'Unknown';
        acc[region] = (acc[region] || 0) + 1;
        return acc;
      },
      {}
    );

    return NextResponse.json({
      organization: {
        name: organization.name,
        description: organization.description,
        logo: organization.logo,
        website: organization.website,
      },
      stats: {
        totalBeneficiaries,
        totalFundsUsed,
        totalPrograms: programs.length,
        totalActivities: activities.length,
      },
      highlights: activities.slice(0, 5).map((a) => ({
        title: a.title,
        description: a.description,
        date: a.date,
        location: a.location,
      })),
      regionStats,
    });
  } catch (error) {
    console.error('Get impact data error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
