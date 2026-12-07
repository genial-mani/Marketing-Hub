import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPromotion extends Document {
  promotionName: string;
  influencerId: mongoose.Types.ObjectId;
  clientId: mongoose.Types.ObjectId;
  twitter?: {
    url?: string;
    postType?: 'post' | 'video';
  };
  instagram?: {
    url?: string;
    postType?: 'post' | 'reel';
  };
  youtube?: {
    url?: string;
    postType?: 'short' | 'video';
  };
  createdAt: Date;
  updatedAt: Date;
}

const promotionSchema = new Schema<IPromotion>(
  {
    promotionName: {
      type: String,
      default: '',
    },
    influencerId: {
      type: Schema.Types.ObjectId,
      ref: 'Influencer',
      required: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    twitter: {
      url: {
        type: String,
      },
      postType: {
        type: String,
        enum: ['post', 'video'],
      },
    },
    instagram: {
      url: {
        type: String,
      },
      postType: {
        type: String,
        enum: ['post', 'reel'],
      },
    },
    youtube: {
      url: {
        type: String,
      },
      postType: {
        type: String,
        enum: ['short', 'video'],
      },
    },
  },
  { timestamps: true }
);

const Promotion: Model<IPromotion> =
  mongoose.models.Promotion || mongoose.model<IPromotion>('Promotion', promotionSchema);

export default Promotion;

