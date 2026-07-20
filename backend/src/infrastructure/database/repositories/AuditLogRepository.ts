/**
 * Audit Log Repository Implementation
 * Implements audit log data persistence using Prisma
 */

import { PrismaClient } from '@prisma/client';
import { IAuditLogRepository, AuditLogData, FindAllAuditLogsOptions } from '../../../domain/interfaces/repositories/IAuditLogRepository';

export class AuditLogRepository implements IAuditLogRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(log: Omit<AuditLogData, 'id' | 'createdAt'>): Promise<AuditLogData> {
    const created = await this.prisma.auditLog.create({
      data: {
        userId: log.userId,
        action: log.action,
        resource: log.resource,
        resourceId: log.resourceId,
        ipAddress: log.ipAddress,
        userAgent: log.userAgent,
        changes: log.changes as any,
      },
    });

    return this.toDomain(created);
  }

  async findAll(options: FindAllAuditLogsOptions = {}): Promise<{ logs: AuditLogData[]; total: number }> {
    const {
      page = 1,
      limit = 50,
      userId,
      resource,
      action,
      startDate,
      endDate,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = options;

    const where: any = {};

    if (userId) {
      where.userId = userId;
    }

    if (resource) {
      where.resource = resource;
    }

    if (action) {
      where.action = action;
    }

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = startDate;
      }
      if (endDate) {
        where.createdAt.lte = endDate;
      }
    }

    const [logs, total] = await Promise.all([
      this.prisma.auditLog.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.auditLog.count({ where }),
    ]);

    return {
      logs: logs.map((log) => this.toDomain(log)),
      total,
    };
  }

  async findByUserId(userId: string, options: FindAllAuditLogsOptions = {}): Promise<{ logs: AuditLogData[]; total: number }> {
    return this.findAll({ ...options, userId });
  }

  async findByResource(resource: string, options: FindAllAuditLogsOptions = {}): Promise<{ logs: AuditLogData[]; total: number }> {
    return this.findAll({ ...options, resource });
  }

  async deleteOlderThan(days: number): Promise<number> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const result = await this.prisma.auditLog.deleteMany({
      where: {
        createdAt: {
          lt: cutoffDate,
        },
      },
    });

    return result.count;
  }

  private toDomain(log: any): AuditLogData {
    return {
      id: log.id,
      userId: log.userId,
      action: log.action,
      resource: log.resource,
      resourceId: log.resourceId,
      ipAddress: log.ipAddress,
      userAgent: log.userAgent,
      changes: log.changes as Record<string, any> | null,
      createdAt: log.createdAt,
    };
  }
}
