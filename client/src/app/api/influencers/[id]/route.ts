import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Influencer from '@/lib/models/Influencer';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const { id } = params;
    const influencer = await Influencer.findById(id).select('-password');
    if (!influencer) {
      return NextResponse.json('no influencers to show', { status: 200 });
    }
    return NextResponse.json(influencer, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching influencer.' },
      { status: 500 }
    );
  }
}

