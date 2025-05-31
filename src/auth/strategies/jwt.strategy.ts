import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(private configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET') || 'your-secret-key';
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
    this.logger.debug(`JWT Strategy initialized with secret: ${secret.substring(0, 5)}...`);
  }

  async validate(payload: any) {
    this.logger.debug(`Raw JWT Payload: ${JSON.stringify(payload)}`);
    
    if (!payload.sub) {
      this.logger.error('JWT Payload missing sub (subject) field');
      return null;
    }

    const user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
    
    this.logger.debug(`JWT Strategy returning user: ${JSON.stringify(user)}`);
    return user;
  }
} 