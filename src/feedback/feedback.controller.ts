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
} from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('feedback')
@UseGuards(JwtAuthGuard)
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post()
  create(@Request() req, @Body() createFeedbackDto: any) {
    return this.feedbackService.create({
      ...createFeedbackDto,
      userId: req.user.id,
    });
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('admin')
  findAll() {
    return this.feedbackService.findAll();
  }

  @Get('pattern/:patternId')
  findByPattern(@Param('patternId') patternId: string) {
    return this.feedbackService.findByPattern(patternId);
  }

  @Get('user')
  findByUser(@Request() req) {
    return this.feedbackService.findByUser(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.feedbackService.findById(id);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateFeedbackDto: any) {
    return this.feedbackService.update(id, updateFeedbackDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.feedbackService.remove(id);
  }

  @Get('pattern/:patternId/rating')
  getAverageRating(@Param('patternId') patternId: string) {
    return this.feedbackService.getAverageRating(patternId);
  }
}
