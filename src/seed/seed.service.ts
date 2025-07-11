import { Injectable, Logger } from '@nestjs/common';
import { DesignPatternsService } from '../design-patterns/design-patterns.service';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly designPatternsService: DesignPatternsService) {}

  async seed() {
    try {
      this.logger.log('Starting database seeding...');
      const patterns = await this.designPatternsService.seedPatterns();
      this.logger.log(
        `Database seeding completed successfully. Seeded ${patterns.length} patterns.`,
      );
      this.logger.debug('Seeded patterns:', patterns);
      return patterns;
    } catch (error) {
      this.logger.error('Error seeding database:', error);
      throw error;
    }
  }
}
