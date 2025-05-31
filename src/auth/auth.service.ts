import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { ProgressService } from '../progress/progress.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private progressService: ProgressService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user.toObject();
      return result;
    }
    return null;
  }

  async login(user: any) {
    this.logger.debug(`Login attempt for user: ${JSON.stringify(user)}`);
    
    // Ensure we have a valid user ID
    const userId = user._id?.toString() || user.id;
    if (!userId) {
      this.logger.error('User object missing ID field');
      throw new UnauthorizedException('Invalid user data');
    }

    const payload = { 
      email: user.email, 
      sub: userId,
      role: user.role 
    };
    
    this.logger.debug(`JWT Payload being created: ${JSON.stringify(payload)}`);
    
    const token = this.jwtService.sign(payload);
    this.logger.debug(`JWT Token generated: ${token.substring(0, 20)}...`);
    
    return {
      access_token: token,
      user: {
        id: userId,
        email: user.email,
        username: user.username,
        role: user.role,
        preferredLanguage: user.preferredLanguage,
      },
    };
  }

  async register(userData: any) {
    this.logger.debug(`Registering new user: ${JSON.stringify(userData)}`);
    
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = await this.usersService.create({
      ...userData,
      password: hashedPassword,
    });
    
    // Create initial progress document for the user
    try {
      await this.progressService.create(user._id.toString(), null);
      this.logger.debug(`Created initial progress document for user: ${user._id}`);
    } catch (error) {
      this.logger.error(`Failed to create progress document: ${error.message}`);
      // Don't throw here, as the user is already created
    }

    const { password, ...result } = user.toObject();
    return result;
  }
} 