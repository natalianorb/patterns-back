import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Feedback, FeedbackDocument } from './schemas/feedback.schema';

@Injectable()
export class FeedbackService {
  constructor(
    @InjectModel(Feedback.name)
    private feedbackModel: Model<FeedbackDocument>,
  ) {}

  async create(createFeedbackDto: any): Promise<Feedback> {
    const feedback = new this.feedbackModel(createFeedbackDto);
    return feedback.save();
  }

  async findAll(): Promise<Feedback[]> {
    return this.feedbackModel.find().exec();
  }

  async findByPattern(patternId: string): Promise<Feedback[]> {
    return this.feedbackModel.find({ patternId }).exec();
  }

  async findByUser(userId: string): Promise<Feedback[]> {
    return this.feedbackModel.find({ userId }).exec();
  }

  async findById(id: string): Promise<Feedback> {
    const feedback = await this.feedbackModel.findById(id).exec();
    if (!feedback) {
      throw new NotFoundException(`Feedback with ID ${id} not found`);
    }
    return feedback;
  }

  async update(id: string, updateFeedbackDto: any): Promise<Feedback> {
    const feedback = await this.feedbackModel
      .findByIdAndUpdate(id, updateFeedbackDto, { new: true })
      .exec();
    if (!feedback) {
      throw new NotFoundException(`Feedback with ID ${id} not found`);
    }
    return feedback;
  }

  async remove(id: string): Promise<void> {
    const result = await this.feedbackModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Feedback with ID ${id} not found`);
    }
  }

  async getAverageRating(patternId: string): Promise<number> {
    const feedbacks = await this.findByPattern(patternId);
    if (feedbacks.length === 0) {
      return 0;
    }
    const sum = feedbacks.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / feedbacks.length;
  }
}
