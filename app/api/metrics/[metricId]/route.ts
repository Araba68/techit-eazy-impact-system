import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authConfig } from '@/lib/auth';
import { db } from '@/lib/db';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { metricId: string } }
) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;
    const { metricId } = params;
    const body = await request.json();
    const { beneficiariesCount, fundsUsed, outcomes, region } = body;

    const metric = await db.metric.findFirst({
      where: { id: metricId, organizationId },
    });

    if (!metric) {
      return NextResponse.json({ error: 'Metric not found' }, { status: 404 });
    }

    const updatedMetric = await db.metric.update({
      where: { id: metricId },
      data: {
        ...(beneficiariesCount !== undefined && { beneficiariesCount }),
        ...(fundsUsed !== undefined && { fundsUsed }),
        ...(outcomes && { outcomes }),
        ...(region && { region }),
      },
    });

    return NextResponse.json(updatedMetric);
  } catch (error) {
    console.error('Update metric error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { metricId: string } }
) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = (session.user as any).organizationId;
    const { metricId } = params;

    const metric = await db.metric.findFirst({
      where: { id: metricId, organizationId },
    });

    if (!metric) {
      return NextResponse.json({ error: 'Metric not found' }, { status: 404 });
    }

    await db.metric.delete({
      where: { id: metricId },
    });

    return NextResponse.json({ message: 'Metric deleted successfully' });
  } catch (error) {
    console.error('Delete metric error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
