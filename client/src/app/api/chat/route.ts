import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Chat from '@/lib/models/Chat';
import { getAuthUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const { senderId, receiverId } = body;

    const newChat = new Chat({
      members: [senderId, receiverId],
    });

    const result = await newChat.save();
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error creating chat' },
      { status: 500 }
    );
  }
}

