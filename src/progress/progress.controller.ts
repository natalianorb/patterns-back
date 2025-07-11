import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Logger,
} from '@nestjs/common';
import { ProgressService } from './progress.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from '../users/users.service';

@Controller('progress')
@UseGuards(JwtAuthGuard)
export class ProgressController {
  private readonly logger = new Logger(ProgressController.name);

  constructor(
    private readonly progressService: ProgressService,
    private readonly usersService: UsersService,
  ) {}

  @Post(':patternId')
  create(@Request() req, @Param('patternId') patternId: string) {
    return this.progressService.create(req.user.id, patternId);
  }

  @Get()
  findAllByUser(@Request() req) {
    return this.progressService.findAllByUser(req.user.id);
  }

  @Get(':patternId')
  findByUserAndPattern(@Request() req, @Param('patternId') patternId: string) {
    return this.progressService.findByUserAndPattern(req.user.id, patternId);
  }

  @Patch(':patternId/completion')
  updateCompletion(
    @Request() req,
    @Param('patternId') patternId: string,
    @Body('percentage') percentage: number,
  ) {
    return this.progressService.updateCompletion(req.user.id, patternId, percentage);
  }

  @Post(':patternId/quizzes/:quizId')
  addCompletedQuiz(
    @Request() req,
    @Param('patternId') patternId: string,
    @Param('quizId') quizId: string,
  ) {
    return this.progressService.addCompletedQuiz(req.user.id, patternId, quizId);
  }

  @Post(':patternId/examples/:exampleId')
  addCompletedExample(
    @Request() req,
    @Param('patternId') patternId: string,
    @Param('exampleId') exampleId: string,
  ) {
    return this.progressService.addCompletedExample(req.user.id, patternId, exampleId);
  }

  @Delete(':patternId')
  remove(@Request() req, @Param('patternId') patternId: string) {
    return this.progressService.remove(req.user.id, patternId);
  }

  @Get('dashboard')
  async getDashboardData(@Request() req) {
    this.logger.debug(`Getting dashboard data for user: ${req.user.id}`);
    return this.progressService.getDashboardData(req.user.id);
  }

  @Post('seed')
  async seedProgress() {
    this.logger.log('Seeding progress documents for all users...');
    const users = await this.usersService.findAll();
    const results = [];

    for (const user of users) {
      try {
        const progress = await this.progressService.create(user._id.toString(), null);
        results.push({
          userId: user._id,
          success: true,
          progressId: progress._id,
        });
      } catch (error) {
        results.push({
          userId: user._id,
          success: false,
          error: error.message,
        });
      }
    }

    return {
      message: 'Progress seeding completed',
      results,
    };
  }
}
