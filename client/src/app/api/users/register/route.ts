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
    const { role, username, password, email } = body;

    if (!role) {
      return NextResponse.json({ message: 'Please select appropriate role to continue.' }, { status: 401 });
    }

    if (!username || !password || !email) {
      return NextResponse.json({ message: 'Please fill all the details.' }, { status: 401 });
    }

    const UserModel: any = role === 'Influencer' ? Influencer : role === 'Client' ? Client : null;
    if (!UserModel) {
      return NextResponse.json({ message: 'Invalid user role login again.' }, { status: 422 });
    }

    const existingUser = await UserModel.findOne({ username });
    if (existingUser) {
      return NextResponse.json({ message: 'Username already exists. Please choose a different username.' }, { status: 422 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    const newUser: any = new UserModel({
      username,
      password: hashedPass,
      email,
    });

    await newUser.save();

    const id = newUser._id.toString();
    const profile_pic = newUser.profilePicture || '';
    const token = signToken({ id, username: newUser.username });

    return NextResponse.json(
      {
        message: 'User registered successfully!',
        token,
        username: newUser.username,
        id,
        role,
        profile_pic,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Registration failed. Please try again later.' },
      { status: 500 }
    );
  }
}
