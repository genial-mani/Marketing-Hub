import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IChat extends Document {
  members: string[];
  createdAt: Date;
  updatedAt: Date;
}

const chatSchema = new Schema<IChat>(
  {
    members: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Chat: Model<IChat> = mongoose.models.Chat || mongoose.model<IChat>('Chat', chatSchema);

export default Chat;

