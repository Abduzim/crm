import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto';
import { SendOtpDto } from './dto/send-otp.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() payload: LoginDto) {
    return (this.authService as AuthService & {
      login(payload: LoginDto): unknown;
    }).login(payload);
  }
  @Post('send-otp')
  sendOtp(@Body() payload: SendOtpDto) {
    return (this.authService as AuthService & {
      sendOtp(payload: SendOtpDto): unknown;
    }).sendOtp(payload);
  }
}
