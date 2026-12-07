import { Inject, Injectable, Logger } from '@nestjs/common';
import cuid from 'cuid';
import { Pool } from 'pg';
import {
  AuditRecordPayload,
  AuditRecords,
} from '../../../../domain/entities/audit.entity';
import { AuditRepositoryInterface } from './audit.repository.interface';

@Injectable()
export class AuditRepository implements AuditRepositoryInterface {
  private readonly logger = new Logger(AuditRepository.name);
  constructor(@Inject('POSTGRES_POOL') private readonly pool: Pool) {}

  async createAudit(payload: AuditRecordPayload): Promise<void> {
    const client = await this.pool.connect();

    try {
      await client.query(
        'INSERT INTO "Audit" (id, action, "actorId", "actorName", "actorRole", description, "createdAt") VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [
          cuid(),
          payload.action,
          payload.actorId,
          payload.actorName,
          payload.actorRole,
          payload.description,
          payload.createdAt,
        ],
      );
      this.logger.log('Audit record created successfully');
    } catch (error) {
      this.logger.error('Error creating audit record', error);
      throw error;
    } finally {
      client.release();
    }
  }

  async allAudits(): Promise<AuditRecords[]> {
    const client = await this.pool.connect();

    try {
      const query = await client.query(
        'SELECT * FROM "Audit" ORDER BY "createdAt" DESC',
      );
      return query.rows.map((row) => ({
        id: row.id,
        action: row.action,
        actorId: row.actorId,
        actorName: row.actorName,
        actorRole: row.actorRole,
        description: row.description,
        createdAt: row.createdAt,
      }));
    } catch (error) {
      this.logger.error('Error fetching audit records', error);
      throw error;
    } finally {
      client.release();
    }
  }
}
