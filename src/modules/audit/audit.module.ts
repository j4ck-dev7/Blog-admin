import { Module } from '@nestjs/common';
import { AuditController } from './audit.controller';
import { AuditService } from './audit.service';
import { AuditRepository } from '../../infrastructure/database/postgres/repositories/audit.repository';
import { adminPostgresRepository } from '../../infrastructure/database/postgres/repositories/admin.repository';
import { PostgresModule } from '../../infrastructure/database/postgres/postgres.module';

@Module({
  imports: [PostgresModule],
  controllers: [AuditController],
  providers: [AuditService, AuditRepository, adminPostgresRepository],
  exports: [AuditService],
})
export class AuditModule {}
