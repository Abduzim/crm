import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SendOtpDto } from './dto/send-otp.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService : AuthService){}

    @Post("login")
    login(@Body() payload : LoginDto){
        return this.authService.login(payload)
    }

    @Post("send-otp")
    sendOtp(@Body() payload : SendOtpDto){
        return this.authService.sendOtp(payload)
    }
}
