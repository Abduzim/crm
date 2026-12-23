import { BadRequestException, Injectable } from '@nestjs/common';
import argon from 'argon2';
import { RedisService } from '../../common/redis/redis.service.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCreatorDto } from './dto/create.creator.dto.js';

@Injectable()
export class CreatorsService {
  constructor(
    private prisma: PrismaService,
    private redisService: RedisService,
  ) {}

  async getAllCreators() {
    const creators = await this.prisma.creator.findMany({
      select: { id: true, fullname: true, phone: true, email: true, created_at: true },
      orderBy: { created_at: 'desc' },
    });

    return { success: true, data: creators };
  }

  async createCreator(payload: CreateCreatorDto) {
    const existOtp = await this.redisService.get(payload.email);

    // Redis qiymatni string (yoki null) qaytaradi
    if (existOtp !== String(payload.otp)) {
      throw new BadRequestException('Otp code wrong');
    }

    const hashPassword = await argon.hash(payload.password);

    await this.prisma.creator.create({
      data: {
        fullname: payload.fullname,
        phone: payload.phone,
        email: payload.email,
        password: hashPassword,
        center_id: payload.center_id,
      },
    });

    await this.redisService.del(payload.email);

    return {
      success: true,
      message: 'User created',
    };
  }
}
