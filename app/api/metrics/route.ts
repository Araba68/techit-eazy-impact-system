import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authConfig } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;
    const body = await request.json();
    const { activityId, beneficiariesCount, fundsUsed, outcomes, region } = body;

    if (!activityId) {
      return NextResponse.json(
        { error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    // Verify activity belongs to organization
    const activity = await db.activity.findFirst({
      where: { id: activityId, organizationId },
    });

    if (!activity) {
      return NextResponse.json(
        { error: 'Activity not found' },
        { status: 404 }
      );
    }

    const metric = await db.metric.create({
      data: {
        activityId,
        organizationId,
        beneficiariesCount: beneficiariesCount || 0,
        fundsUsed: fundsUsed || 0,
        outcomes,
        region,
      },
    });

    return NextResponse.json(metric, { status: 201 });
  } catch (error) {
    console.error('Create metric error:', error);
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
    const searchParams = request.nextUrl.searchParams;
    const activityId = searchParams.get('activityId');

    let where: any = { organizationId };
    if (activityId) {
      where.activityId = activityId;
    }

    const metrics = await db.metric.findMany({
      where,
      include: { activity: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(metrics);
  } catch (error) {
    console.error('Get metrics error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
