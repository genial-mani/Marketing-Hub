import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Chat from '@/lib/models/Chat';
import { getAuthUser } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { firstId: string; secondId: string } }
) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const { firstId, secondId } = params;
    const chat = await Chat.findOne({
      members: { $all: [firstId, secondId] },
    });

    return NextResponse.json(chat, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error finding chat' },
      { status: 500 }
    );
  }
}

