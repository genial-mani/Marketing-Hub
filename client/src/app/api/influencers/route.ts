import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Influencer from '@/lib/models/Influencer';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const influencers = await Influencer.find().select('-password');
    if (!influencers || influencers.length === 0) {
      return NextResponse.json('No Influencers found', { status: 200 });
    }
    return NextResponse.json(influencers, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching Influencers.' },
      { status: 500 }
    );
  }
}

