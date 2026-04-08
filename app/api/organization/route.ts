import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authConfig } from '@/lib/auth';
import { db } from '@/lib/db';

function normalizeValue(value: unknown) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function GET() {
  try {
    const session = (await getServerSession(authConfig)) as any;
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = session.user.organizationId;
    const organization = await db.organization.findUnique({
      where: { id: organizationId },
      select: {
        name: true,
        slug: true,
        description: true,
        website: true,
        country: true,
        sector: true,
        logo: true,
      },
    });

    if (!organization) {
      return NextResponse.json({ error: 'Organization not found' }, { status: 404 });
    }

    return NextResponse.json({ organization });
  } catch (error) {
    console.error('Organization GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = (await getServerSession(authConfig)) as any;
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const organizationId = session.user.organizationId;
    const body = await request.json();
    const description = normalizeValue(body.description);
    const website = normalizeValue(body.website);
    const country = normalizeValue(body.country);
    const sector = normalizeValue(body.sector);
    const logo = normalizeValue(body.logo);

    const updatedOrganization = await db.organization.update({
      where: { id: organizationId },
      data: {
        description,
        website,
        country,
        sector,
        logo,
      },
      select: {
        name: true,
        slug: true,
        description: true,
        website: true,
        country: true,
        sector: true,
        logo: true,
      },
    });

    return NextResponse.json({ organization: updatedOrganization });
  } catch (error) {
    console.error('Organization PUT error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
