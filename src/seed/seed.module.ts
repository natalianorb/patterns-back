import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { DesignPatternsModule } from '../design-patterns/design-patterns.module';

@Module({
  imports: [DesignPatternsModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
