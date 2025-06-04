import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: any): Promise<UserDocument> {
    try {
      const createdUser = new this.userModel(createUserDto);
      const savedUser = await createdUser.save();
      return savedUser;
    } catch (error) {
      this.logger.error(`[create] Error creating user: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().exec();
  }

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<UserDocument> {
    try {
      const user = await this.userModel.findOne({ email }).exec();
      return user;
    } catch (error) {
      this.logger.error(`[findByEmail] Error searching for user: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, updateUserDto: any): Promise<UserDocument> {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .exec();
    if (!updatedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return updatedUser;
  }

  async remove(id: string): Promise<void> {
    const result = await this.userModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }

  async updateProgress(userId: string, patternId: string, progress: number): Promise<UserDocument> {
    const user = await this.findById(userId);
    user.patternProgress.set(patternId, progress);
    if (progress === 100) {
      user.completedPatterns.push(patternId);
    }
    return user.save();
  }

  async addAchievement(userId: string, achievement: string): Promise<UserDocument> {
    const user = await this.findById(userId);
    if (!user.achievements.includes(achievement)) {
      user.achievements.push(achievement);
      return user.save();
    }
    return user;
  }
} 