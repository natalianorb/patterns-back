import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Progress } from './schemas/progress.schema';
import { DesignPattern } from '../design-patterns/schemas/design-pattern.schema';

@Injectable()
export class ProgressService {
  private readonly logger = new Logger(ProgressService.name);

  constructor(
    @InjectModel(Progress.name) private progressModel: Model<Progress>,
    @InjectModel(DesignPattern.name)
    private designPatternModel: Model<DesignPattern>,
  ) {}

  async create(userId: string, patternId: string | null): Promise<Progress> {
    const progress = new this.progressModel({
      userId,
      patternId,
      completionPercentage: 0,
    });
    return progress.save();
  }

  async findByUserAndPattern(userId: string, patternId: string): Promise<Progress> {
    this.logger.debug(`Finding progress for user ${userId} and pattern ${patternId}`);

    // If patternId is "dashboard", return the initial progress document
    if (patternId === 'dashboard') {
      const progress = await this.progressModel
        .findOne({
          userId,
          patternId: null,
        })
        .exec();

      if (!progress) {
        this.logger.debug('Initial progress not found, creating one');
        return this.create(userId, null);
      }

      this.logger.debug(`Found initial progress: ${JSON.stringify(progress)}`);
      return progress;
    }

    // For regular pattern progress
    const progress = await this.progressModel
      .findOne({
        userId,
        $or: [{ patternId: patternId }, { patternId: null }],
      })
      .exec();

    if (!progress) {
      this.logger.debug('Progress not found');
      throw new NotFoundException('Progress not found');
    }

    this.logger.debug(`Found progress: ${JSON.stringify(progress)}`);
    return progress;
  }

  async findAllByUser(userId: string): Promise<Progress[]> {
    return this.progressModel.find({ userId }).exec();
  }

  async updateCompletion(userId: string, patternId: string, percentage: number): Promise<Progress> {
    const progress = await this.findByUserAndPattern(userId, patternId);
    progress.completionPercentage = percentage;
    progress.lastAccessed = new Date();
    return progress.save();
  }

  async addCompletedQuiz(userId: string, patternId: string, quizId: string): Promise<Progress> {
    const progress = await this.findByUserAndPattern(userId, patternId);
    if (!progress.completedQuizzes.includes(quizId)) {
      progress.completedQuizzes.push(quizId);
      progress.lastAccessed = new Date();
      return progress.save();
    }
    return progress;
  }

  async addCompletedExample(
    userId: string,
    patternId: string,
    exampleId: string,
  ): Promise<Progress> {
    const progress = await this.findByUserAndPattern(userId, patternId);
    if (!progress.completedExamples.includes(exampleId)) {
      progress.completedExamples.push(exampleId);
      progress.lastAccessed = new Date();
      return progress.save();
    }
    return progress;
  }

  async remove(userId: string, patternId: string): Promise<void> {
    const result = await this.progressModel.deleteOne({ userId, patternId }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('Progress not found');
    }
  }

  async getDashboardData(userId: string) {
    this.logger.debug(`Getting dashboard data for user: ${userId}`);

    // Get user's progress
    let progressList = await this.findAllByUser(userId);
    this.logger.debug(`Found ${progressList.length} progress documents`);

    // If no progress exists, create initial progress
    if (progressList.length === 0) {
      this.logger.debug('No progress found, creating initial progress');
      const initialProgress = await this.create(userId, null);
      progressList = [initialProgress];
    }

    // Get all design patterns to calculate category progress
    const patterns = await this.designPatternModel.find();
    this.logger.debug(`Found ${patterns.length} design patterns`);

    // Calculate overall progress
    const completedPatterns = progressList.reduce((acc, progress) => {
      return [...acc, ...(progress.completedPatterns || [])];
    }, []);
    const overallProgress =
      patterns.length > 0 ? Math.round((completedPatterns.length / patterns.length) * 100) : 0;

    // Calculate category progress
    const categories = ['Creational', 'Structural', 'Behavioral', 'Architectural'];
    const patternCategories = categories.map((category) => {
      const categoryPatterns = patterns.filter((p) => p.category === category);
      const completedCategoryPatterns = completedPatterns.filter((p) =>
        categoryPatterns.some((cp) => cp._id.toString() === p.toString()),
      );
      return {
        name: `${category} Patterns`,
        progress:
          categoryPatterns.length > 0
            ? Math.round((completedCategoryPatterns.length / categoryPatterns.length) * 100)
            : 0,
      };
    });

    // Get recent activities from all progress documents
    const recentActivities = progressList
      .reduce((acc, progress) => [...acc, ...(progress.activities || [])], [])
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 3);

    return {
      overallProgress,
      patternCategories,
      recentActivities,
    };
  }
}
