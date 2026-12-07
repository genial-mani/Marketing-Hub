import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Influencer from '@/lib/models/Influencer';
import Client from '@/lib/models/Client';
import { getAuthUser } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const influencerId = params.id;
    const influencer = await Influencer.findById(influencerId).populate(
      'reviews.clientId',
      'username _id profilePicture'
    );
    if (!influencer) {
      return NextResponse.json({ message: 'Influencer not found' }, { status: 404 });
    }
    const sortedReviews = [...influencer.reviews].sort(
      (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return NextResponse.json(sortedReviews, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching reviews' },
      { status: 500 }
    );
  }
}

export async function POST(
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
    const { clientId, rating, comment } = body;

    if (!rating) {
      return NextResponse.json({ message: 'Provide rating.' }, { status: 400 });
    }

    const clientExists = await Client.findById(clientId);
    if (!clientExists) {
      return NextResponse.json('You can not add review.', { status: 404 });
    }

    const influencer = await Influencer.findById(influencerId);
    if (!influencer) {
      return NextResponse.json('Influencer not found.', { status: 404 });
    }

    const newReview = {
      clientId,
      rating: Number(rating),
      comment: comment || '',
      date: new Date(),
    };

    influencer.reviews.push(newReview as any);
    await influencer.save();

    return NextResponse.json(
      { newReview, message: 'Review added successfully.' },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error adding review try again.' },
      { status: 500 }
    );
  }
}

