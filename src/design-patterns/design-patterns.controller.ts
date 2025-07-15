import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Logger,
} from '@nestjs/common';
import { DesignPatternsService } from './design-patterns.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('patterns')
export class DesignPatternsController {
  private readonly logger = new Logger(DesignPatternsController.name);

  constructor(private readonly designPatternsService: DesignPatternsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  create(@Body() createDesignPatternDto: any) {
    return this.designPatternsService.create(createDesignPatternDto);
  }

  @Get()
  async findAll() {
    this.logger.debug('GET /patterns - Finding all patterns');
    const patterns = await this.designPatternsService.findAll();
    this.logger.debug(`Found ${patterns.length} patterns`);
    return patterns;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.designPatternsService.findById(id);
  }

  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    return this.designPatternsService.findByCategory(category);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateDesignPatternDto: any) {
    return this.designPatternsService.update(id, updateDesignPatternDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.designPatternsService.remove(id);
  }

  @Post(':id/examples')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  addExample(@Param('id') id: string, @Body() example: any) {
    return this.designPatternsService.addExample(id, example);
  }

  @Patch(':id/difficulty')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  updateDifficulty(
    @Param('id') id: string,
    @Body('difficulty') difficulty: 'EASY' | 'MEDIUM' | 'HARD',
  ) {
    return this.designPatternsService.updateDifficulty(id, difficulty);
  }

  @Post(':id/quizzes')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  addQuiz(@Param('id') id: string, @Body() quiz: any) {
    return this.designPatternsService.addQuiz(id, quiz);
  }
}
