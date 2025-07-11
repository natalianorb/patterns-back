import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DesignPatternsModule } from './design-patterns/design-patterns.module';
import { ProgressModule } from './progress/progress.module';
import { FeedbackModule } from './feedback/feedback.module';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const uri =
          configService.get<string>('MONGODB_URI') || 'mongodb://localhost:27017/design-patterns';
        console.log('Connecting to MongoDB:', uri);
        return {
          uri,
          useNewUrlParser: true,
          useUnifiedTopology: true,
        };
      },
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    DesignPatternsModule,
    ProgressModule,
    FeedbackModule,
    SeedModule,
  ],
})
export class AppModule {}
