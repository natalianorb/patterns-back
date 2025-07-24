import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DesignPatternDocument = DesignPattern & Document;

@Schema()
export class DesignPattern {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  nameRu: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  descriptionRu: string;

  @Prop({
    required: true,
    enum: ['Creational', 'Structural', 'Behavioral', 'Architectural'],
  })
  category: string;

  @Prop({ required: true, enum: ['Beginner', 'Intermediate', 'Advanced'] })
  difficulty: string;

  @Prop({ required: true })
  examples: string[];

  @Prop({ required: true })
  examplesRu: string[];

  @Prop({ type: [String], required: true })
  useCases: string[];

  @Prop({ required: true })
  useCasesRu: string[];

  @Prop({ required: true })
  codeExample: string;

  @Prop({ required: true })
  structure: string;

  @Prop({ required: true })
  example: string;

  @Prop({ required: true })
  exercise: string;

  @Prop({ type: [Object], default: [] })
  quizzes: any[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const DesignPatternSchema = SchemaFactory.createForClass(DesignPattern);
