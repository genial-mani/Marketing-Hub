import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Client from '@/lib/models/Client';
import Influencer from '@/lib/models/Influencer';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const { id } = params;

    let user = await Influencer.findById(id).select('-password');
    if (user) {
      return NextResponse.json({ user, role: 'Influencer' }, { status: 200 });
    }

    user = await Client.findById(id).select('-password');
    if (user) {
      return NextResponse.json({ user, role: 'Client' }, { status: 200 });
    }

    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching user' },
      { status: 500 }
    );
  }
}

