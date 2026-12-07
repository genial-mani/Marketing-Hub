import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IClient extends Document {
  username: string;
  password?: string;
  email: string;
  mobileNumber?: string;
  name?: string;
  businessName?: string;
  profilePicture?: string;
  backgroundImage?: string;
  promotions: number;
  createdAt: Date;
  updatedAt: Date;
}

const clientSchema = new Schema<IClient>(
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
    mobileNumber: {
      type: String,
      default: '',
    },
    name: {
      type: String,
      default: '',
    },
    businessName: {
      type: String,
      default: '',
    },
    profilePicture: {
      type: String,
      default: '',
    },
    backgroundImage: {
      type: String,
      default: '',
    },
    promotions: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Client: Model<IClient> =
  mongoose.models.Client || mongoose.model<IClient>('Client', clientSchema);

export default Client;

