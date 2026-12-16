import { Injectable } from '@nestjs/common';
import { EmailService } from '../../common/email/email.service.js';
import { RedisService } from '../../common/redis/redis.service.js';
import { SendOtpDto } from './dto/send-otp.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private emailService: EmailService,
    private redisService: RedisService,
  ) {}

  async sendOtp(payload: SendOtpDto) {
    const generateOtp = Math.floor(Math.random() * 100000);
    await this.emailService.sendEmail(payload.email, generateOtp);
    await this.redisService.set(payload.email, generateOtp);

    return {
      success: true,
      message: `Send otp to this ${payload.email}`,
    };
  }
}
