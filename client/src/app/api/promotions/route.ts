import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Promotion from '@/lib/models/Promotion';
import Influencer from '@/lib/models/Influencer';
import Client from '@/lib/models/Client';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const promotions = await Promotion.find()
      .sort({ createdAt: -1 })
      .populate('clientId', 'username profilePicture businessName')
      .populate('influencerId', 'username profilePicture name');

    if (!promotions) {
      return NextResponse.json({ message: 'No promotions to show.' }, { status: 404 });
    }
    return NextResponse.json(promotions, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error fetching promotions.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const { promotionName, clientId, twitter, instagram, youtube } = body;
    const influencerId = auth.id;

    if (!clientId || !twitter || !instagram || !youtube) {
      return NextResponse.json({ message: 'Fill in all the details.' }, { status: 401 });
    }

    const newPromotion = new Promotion({
      promotionName,
      influencerId,
      clientId,
      twitter,
      instagram,
      youtube,
    });

    const savedPromotion = await newPromotion.save();
    const influencer = await Influencer.findById(influencerId);
    const client = await Client.findById(clientId);

    if (influencer) {
      await Influencer.findByIdAndUpdate(influencerId, {
        promotions: (influencer.promotions || 0) + 1,
      });
    }

    if (client) {
      await Client.findByIdAndUpdate(clientId, {
        promotions: (client.promotions || 0) + 1,
      });
    }

    return NextResponse.json(
      { savedPromotion, message: 'Promotion added successfully.' },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error creating promotion.' },
      { status: 500 }
    );
  }
}

