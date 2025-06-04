import { Injectable, UnauthorizedException, Logger, BadRequestException } from '@nestjs/common';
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
    try {
      const user = await this.usersService.findByEmail(email);
      
      if (!user) {
        return null;
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      
      if (user && isPasswordValid) {
        const { password, ...result } = user.toObject();
        return result;
      }
      
      return null;
    } catch (error) {
      this.logger.error(`[validateUser] Error during validation: ${error.message}`, error.stack);
      throw error;
    }
  }

  async login(user: any) {
    // Ensure we have a valid user ID
    const userId = user._id?.toString() || user.id;
    if (!userId) {
      throw new UnauthorizedException('Invalid user data');
    }

    // Include minimal user data in the token
    const payload = { 
      sub: userId,
      email: user.email,
      username: user.username,
      role: user.role,
      preferredLanguage: user.preferredLanguage
    };
    
    const token = this.jwtService.sign(payload);
    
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
    try {
      // Check if user already exists
      const existingUser = await this.usersService.findByEmail(userData.email);
      if (existingUser) {
        throw new BadRequestException('User with this email already exists');
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Create the user
      const user = await this.usersService.create({
        ...userData,
        password: hashedPassword,
      });
      
      // Create initial progress document
      try {
        await this.progressService.create(user._id.toString(), null);
      } catch (error) {
        this.logger.error(`[register] Failed to create progress document: ${error.message}`, error.stack);
        // Don't throw here, as the user is already created
      }

      const { password, ...result } = user.toObject();
      return result;
    } catch (error) {
      this.logger.error(`[register] Registration failed: ${error.message}`, error.stack);
      throw error;
    }
  }
} 