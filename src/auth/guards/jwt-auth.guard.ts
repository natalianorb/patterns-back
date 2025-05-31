import { Injectable, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name);

  handleRequest(err: any, user: any, info: any, context: any) {
    this.logger.debug(`JWT Guard - User: ${JSON.stringify(user)}`);
    this.logger.debug(`JWT Guard - Error: ${JSON.stringify(err)}`);
    this.logger.debug(`JWT Guard - Info: ${JSON.stringify(info)}`);
    return super.handleRequest(err, user, info, context);
  }
} 