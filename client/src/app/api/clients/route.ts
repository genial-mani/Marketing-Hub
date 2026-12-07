import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Client from '@/lib/models/Client';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const clients = await Client.find().select('-password');
    if (!clients || clients.length === 0) {
      return NextResponse.json('No clients found.', { status: 200 });
    }
    return NextResponse.json(clients, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching clients.' },
      { status: 500 }
    );
  }
}

