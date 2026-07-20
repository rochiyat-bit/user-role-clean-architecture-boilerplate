/**
 * Audit Log Repository Interface
 * Defines the contract for audit log data persistence operations
 */

export interface AuditLogData {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  changes: Record<string, any> | null;
  createdAt: Date;
}

export interface IAuditLogRepository {
  create(log: Omit<AuditLogData, 'id' | 'createdAt'>): Promise<AuditLogData>;
  findAll(options?: FindAllAuditLogsOptions): Promise<{ logs: AuditLogData[]; total: number }>;
  findByUserId(userId: string, options?: FindAllAuditLogsOptions): Promise<{ logs: AuditLogData[]; total: number }>;
  findByResource(resource: string, options?: FindAllAuditLogsOptions): Promise<{ logs: AuditLogData[]; total: number }>;
  deleteOlderThan(days: number): Promise<number>; // Returns count of deleted logs
}

export interface FindAllAuditLogsOptions {
  page?: number;
  limit?: number;
  userId?: string;
  resource?: string;
  action?: string;
  startDate?: Date;
  endDate?: Date;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
