import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authConfig } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;

    // Get all programs
    const programs = await db.program.findMany({
      where: { organizationId },
    });

    // Get all activities
    const activities = await db.activity.findMany({
      where: { organizationId },
    });

    // Get all metrics
    const metrics = await db.metric.findMany({
      where: { organizationId },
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

    // Get recent activities (last 5)
    const recentActivities = activities
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    return NextResponse.json({
      totalPrograms: programs.length,
      totalActivities: activities.length,
      totalBeneficiaries,
      totalFundsUsed,
      programStats: {
        active: programs.filter((p) => p.status === 'active').length,
        completed: programs.filter((p) => p.status === 'completed').length,
        paused: programs.filter((p) => p.status === 'paused').length,
      },
      activityStats: {
        pending: activities.filter((a) => a.status === 'pending').length,
        inProgress: activities.filter((a) => a.status === 'in_progress').length,
        completed: activities.filter((a) => a.status === 'completed').length,
      },
      recentActivities,
    });
  } catch (error) {
    console.error('Get dashboard overview error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
