import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authConfig } from '@/lib/auth';
import { db } from '@/lib/db';

// Helper function to generate summary text
function generateSummary(
  org: any,
  totalBeneficiaries: number,
  totalPrograms: number,
  totalActivities: number,
  recentActivities: any[]
): string {
  const date = new Date().toLocaleDateString();
  const recentActivityText = recentActivities
    .map((a) => `- ${a.title} (${new Date(a.date).toLocaleDateString()})`)
    .join('\n');

  return `
IMPACT SUMMARY REPORT - ${org.name}
Generated: ${date}

EXECUTIVE SUMMARY
================

Organization: ${org.name}
Sector: ${org.sector || 'Not specified'}
Country: ${org.country || 'Not specified'}

KEY METRICS
===========
- Total Beneficiaries Reached: ${totalBeneficiaries.toLocaleString()}
- Total Programs: ${totalPrograms}
- Total Activities: ${totalActivities}
- Average Beneficiaries per Activity: ${totalActivities > 0 ? Math.round(totalBeneficiaries / totalActivities) : 0}

RECENT ACTIVITIES
=================
${recentActivityText || 'No recent activities'}

CONCLUSION
==========
${org.name} continues its commitment to driving social impact through targeted programs and community engagement.

---
This is an automatically generated report. For detailed analysis, please visit the dashboard.
  `.trim();
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;

    // Get organization
    const organization = await db.organization.findUnique({
      where: { id: organizationId },
    });

    if (!organization) {
      return NextResponse.json(
        { error: 'Organization not found' },
        { status: 404 }
      );
    }

    // Get metrics for aggregation
    const metrics = await db.metric.findMany({
      where: { organizationId },
    });

    const programs = await db.program.findMany({
      where: { organizationId },
    });

    const activities = await db.activity.findMany({
      where: { organizationId },
      orderBy: { date: 'desc' },
      take: 5,
    });

    // Calculate totals
    const totalBeneficiaries = metrics.reduce(
      (sum, m) => sum + (m.beneficiariesCount || 0),
      0
    );

    // Generate summary
    const content = generateSummary(
      organization,
      totalBeneficiaries,
      programs.length,
      activities.length,
      activities
    );

    // Save report to database
    const report = await db.report.create({
      data: {
        organizationId,
        title: `Impact Summary Report - ${new Date().toLocaleDateString()}`,
        content,
        type: 'summary',
        period: 'monthly',
      },
    });

    return NextResponse.json(
      {
        report,
        message: 'Report generated successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Generate report error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;

    const reports = await db.report.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Get reports error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
