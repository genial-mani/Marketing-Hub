import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Client from '@/lib/models/Client';
import { getAuthUser } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const { id } = params;
    const client = await Client.findById(id).select('-password');
    if (!client) {
      return NextResponse.json({ message: 'Client not found' }, { status: 404 });
    }
    return NextResponse.json(client, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Client not found' },
      { status: 404 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized. No or invalid token.' }, { status: 403 });
    }

    await connectDB();
    const clientId = params.id;
    const body = await req.json();
    const { name, email, username, mobileNumber, businessName, profilePicture, backgroundImage } = body;

    const updatedClient = await Client.findByIdAndUpdate(
      clientId,
      {
        name,
        email,
        username,
        mobileNumber,
        businessName,
        profilePicture,
        backgroundImage,
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedClient) {
      return NextResponse.json({ message: 'Client not found' }, { status: 404 });
    }

    return NextResponse.json(updatedClient, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: 'Error updating profile', error: error?.message },
      { status: 500 }
    );
  }
}

