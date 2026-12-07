import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Message from '@/lib/models/Message';
import { getAuthUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const { chatId, senderId, text } = body;

    const message = new Message({
      chatId,
      senderId,
      text,
    });

    const result = await message.save();
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error saving message' },
      { status: 500 }
    );
  }
}

