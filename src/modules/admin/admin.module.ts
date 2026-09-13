import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { InviteRepository } from '../../infrastructure/database/postgres/repositories/invite.repository';
import { adminPostgresRepository } from '../../infrastructure/database/postgres/repositories/admin.repository';
import { PostgresModule } from '../../infrastructure/database/postgres/postgres.module';
import { RedisClientProvider } from '../../config/redis.config';
import { AuditModule } from '../audit/audit.module';
import { createMailerConfig } from '../../config/mail.config';

@Module({
  imports: [
    ConfigModule,
    PostgresModule,
    AuditModule,
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: createMailerConfig,
    }),
  ],
  controllers: [AdminController],
  providers: [
    AdminService,
    InviteRepository,
    adminPostgresRepository,
    RedisClientProvider,
  ],
  exports: [AdminService],
})
export class AdminModule {}
