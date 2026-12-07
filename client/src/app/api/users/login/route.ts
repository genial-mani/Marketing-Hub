import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import Client from '@/lib/models/Client';
import Influencer from '@/lib/models/Influencer';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { role, username, password } = body;

    if (!role) {
      return NextResponse.json({ message: 'Please select appropriate role to continue.' }, { status: 401 });
    }

    const UserModel: any = role === 'Influencer' ? Influencer : role === 'Client' ? Client : null;
    if (!UserModel) {
      return NextResponse.json({ message: 'Invalid user role login again.' }, { status: 422 });
    }

    const user: any = await UserModel.findOne({ username });
    if (!user || !user.password) {
      return NextResponse.json(
        { message: 'Invalid credentials. Check your username and password.' },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { message: 'Invalid credentials. Please check your username and password.' },
        { status: 401 }
      );
    }

    const id = user._id.toString();
    const profile_pic = user.profilePicture || '';
    const token = signToken({ id, username: user.username });

    return NextResponse.json({
      id,
      username: user.username,
      role,
      token,
      profile_pic,
    });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Login failed. Please try again later.' },
      { status: 500 }
    );
  }
}
