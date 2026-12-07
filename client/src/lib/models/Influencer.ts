import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReview {
  clientId: mongoose.Types.ObjectId;
  rating: number;
  comment?: string;
  date?: Date;
}

export interface IInfluencer extends Document {
  username: string;
  password?: string;
  email: string;
  name?: string;
  mobileNumber?: string;
  bio?: string;
  profilePicture?: string;
  socialMediaLinks: {
    youtube?: string;
    instagram?: string;
    twitter?: string;
  };
  reviews: IReview[];
  categories: string[];
  promotions: number;
  createdAt: Date;
  updatedAt: Date;
}

const influencerSchema = new Schema<IInfluencer>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      default: '',
    },
    mobileNumber: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
    },
    profilePicture: {
      type: String,
      default: '',
    },
    socialMediaLinks: {
      youtube: {
        type: String,
        default: '',
      },
      instagram: {
        type: String,
        default: '',
      },
      twitter: {
        type: String,
        default: '',
      },
    },
    reviews: [
      {
        clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
        rating: { type: Number, required: true },
        comment: { type: String, default: '' },
        date: { type: Date, default: Date.now },
      },
    ],
    categories: [
      {
        type: String,
      },
    ],
    promotions: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Influencer: Model<IInfluencer> =
  mongoose.models.Influencer || mongoose.model<IInfluencer>('Influencer', influencerSchema);

export default Influencer;

