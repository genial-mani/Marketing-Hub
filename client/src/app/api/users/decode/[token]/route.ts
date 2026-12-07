import { NextRequest, NextResponse } from 'next/server';
import { decodeToken } from '@/lib/auth';

export async function POST(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const { token } = params;
    const decoded = decodeToken(token);

    if (!decoded || !decoded.exp) {
      return NextResponse.json({ message: false }, { status: 200 });
    }

    const isValid = Math.floor(Date.now() / 1000) < decoded.exp;
    return NextResponse.json({ message: isValid }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: 'Authentication failed. Please login again.' }, { status: 401 });
  }
}

