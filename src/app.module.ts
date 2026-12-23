import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from './common/email/email.module.js';
import { RedisModule } from './common/redis/redis.module.js';
import { PrismaModule } from './core/database/prisma.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { CreatorsModule } from './modules/creators/creators.module.js';
import { BranchesModule } from './modules/branches/branches.module.js';
import { SeederModule } from './core/seed/seeder.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    EmailModule,
    CentersModule,
    CreatorsModule,
    AuthModule,
    BranchesModule,
    RedisModule,
    SeederModule
  ],
})
export class AppModule {}
