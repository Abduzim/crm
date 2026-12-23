import { Injectable, NotFoundException } from '@nestjs/common';
import { SendOtpDto } from './dto/send-otp.dto.js';
import { EmailService } from '../../common/email/email.service.js';
import { RedisService } from '../../common/redis/redis.service.js';
import { LoginDto } from './dto/login.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from "argon2"
import { Roles } from "../../generated/prisma/enums.js"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private emailService: EmailService,
        private redisService : RedisService,
        private prisma : PrismaService,
        private jwtService : JwtService     
    ) { }

    async login(payload: LoginDto) {
        const user = await this.prisma.user.findFirst({
            where: { phone: payload.phone },
            include: { branch: true }
        })
        const creator = user ? null : await this.prisma.creator.findFirst({
            where: { phone: payload.phone }
        })
        const account = user ?? creator

        if (!account || !await argon.verify(account.password, payload.password)) {
            throw new NotFoundException("User not found")
        }

        const data = {
            id: account.id,
            role: user ? user.role : Roles.creator,
            center_id: user ? user.branch.center_id : creator!.center_id
        }
        const options = { secret: process.env.JWT_SECRET }

        return {
            success: true,
            message: "User login",
            accessToken: this.jwtService.sign(data, options),
            refreshToken: this.jwtService.sign(data, { ...options, expiresIn: "7d" }),
        }
    }

    async sendOtp(payload: SendOtpDto) {
        let generateOtp = Math.floor(Math.random() * 100000)
        this.emailService.sendEmail(payload.email, generateOtp)

        this.redisService.set(payload.email, generateOtp)

        return {
            success: true,
            message: `Send otp to this ${payload.email}` 
        }
    }
}
