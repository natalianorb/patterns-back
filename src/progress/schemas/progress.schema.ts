import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Progress extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'DesignPattern' })
  patternId: Types.ObjectId;

  @Prop({ default: 0 })
  completionPercentage: number;

  @Prop({ type: [String], default: [] })
  completedQuizzes: string[];

  @Prop({ type: [String], default: [] })
  completedExamples: string[];

  @Prop({ type: Date, default: Date.now })
  lastAccessed: Date;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'DesignPattern' }], default: [] })
  completedPatterns: Types.ObjectId[];

  @Prop({
    type: [
      {
        icon: String,
        title: String,
        time: String,
      },
    ],
    default: [],
  })
  activities: Array<{
    icon: string;
    title: string;
    time: string;
  }>;
}

export const ProgressSchema = SchemaFactory.createForClass(Progress);
