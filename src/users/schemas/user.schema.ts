import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ required: true })
  username: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true, enum: ['user', 'admin'], default: 'user' })
  role: string;

  @Prop({ required: true, enum: ['en', 'ru'], default: 'en' })
  preferredLanguage: string;

  @Prop({ type: Map, of: Number, default: {} })
  patternProgress: Map<string, number>;

  @Prop({ type: [String], default: [] })
  completedPatterns: string[];

  @Prop({ type: [String], default: [] })
  achievements: string[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User); 