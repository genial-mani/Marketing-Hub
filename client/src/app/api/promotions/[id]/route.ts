import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Promotion from '@/lib/models/Promotion';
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
    const promotionId = params.id;
    const body = await req.json();
    const { promotionName, clientId, twitter, instagram, youtube } = body;

    const promotion = await Promotion.findById(promotionId);
    if (!promotion) {
      return NextResponse.json({ message: 'Promotion not found.' }, { status: 404 });
    }

    if (promotion.influencerId.toString() !== auth.id) {
      return NextResponse.json({ message: 'Unauthorized action.' }, { status: 403 });
    }

    const updatedPromotion = await Promotion.findByIdAndUpdate(
      promotionId,
      { promotionName, clientId, twitter, instagram, youtube },
      { new: true, runValidators: true }
    );

    return NextResponse.json(
      { updatedPromotion, message: 'Promotion updated successfully.' },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error Updating promotion.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = getAuthUser(req);
    if (!auth) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const promotionId = params.id;
    const promotion = await Promotion.findById(promotionId);
    if (!promotion) {
      return NextResponse.json({ message: 'Promotion not found.' }, { status: 404 });
    }

    if (promotion.influencerId.toString() !== auth.id) {
      return NextResponse.json({ message: 'Unauthorized action.' }, { status: 403 });
    }

    await Promotion.findOneAndDelete({
      _id: promotionId,
      influencerId: auth.id,
    });

    return NextResponse.json({ message: 'Promotion deleted successfully' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || 'Error deleting promotion.' },
      { status: 500 }
    );
  }
}

