import { Injectable, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name);

  handleRequest(err: any, user: any, info: any, context: any) {
    if (err) {
      this.logger.error(`JWT Guard - Error: ${err.message}`, err.stack);
    }
    return super.handleRequest(err, user, info, context);
  }
}
