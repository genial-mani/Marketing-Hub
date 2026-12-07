import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Influencer from '@/lib/models/Influencer';
import { getAuthUser } from '@/lib/auth';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const influencerId = params.id;
    const body = await req.json();
    const { username, email, name, bio, profilePicture, socialMediaLinks, categories } = body;

    const updatedInfluencer = await Influencer.findByIdAndUpdate(
      influencerId,
      {
        username,
        email,
        name,
        bio,
        profilePicture,
        socialMediaLinks,
        categories,
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedInfluencer) {
      return NextResponse.json({ message: 'Influencer not found' }, { status: 404 });
    }

    return NextResponse.json(
      { message: 'Influencer updated successfully', influencer: updatedInfluencer },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error updating influencer' },
      { status: 500 }
    );
  }
}

