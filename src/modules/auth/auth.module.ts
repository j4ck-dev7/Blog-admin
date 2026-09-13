import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';
import { adminPostgresRepository } from '../../infrastructure/database/postgres/repositories/admin.repository';
import { PostgresModule } from '../../infrastructure/database/postgres/postgres.module';
import { RedisClientProvider } from '../../config/redis.config';
import { AuthRateLimitGuard } from './guards/rate-limit.guard';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [ConfigModule, PostgresModule, AuditModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    TokenService,
    adminPostgresRepository,
    RedisClientProvider,
    AuthRateLimitGuard,
  ],
  exports: [AuthService],
})
export class AuthModule {}
