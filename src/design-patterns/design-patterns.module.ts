import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DesignPatternsController } from './design-patterns.controller';
import { DesignPatternsService } from './design-patterns.service';
import { DesignPattern, DesignPatternSchema } from './schemas/design-pattern.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DesignPattern.name, schema: DesignPatternSchema }
    ])
  ],
  controllers: [DesignPatternsController],
  providers: [DesignPatternsService],
  exports: [DesignPatternsService]
})
export class DesignPatternsModule {} 