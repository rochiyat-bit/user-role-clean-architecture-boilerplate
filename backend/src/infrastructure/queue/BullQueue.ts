/**
 * Bull Queue Implementation
 * Implements background job processing using Bull
 */

import Bull, { Queue, Job, JobOptions } from 'bull';

export interface QueueConfig {
  redis: {
    host: string;
    port: number;
    password?: string;
  };
}

export interface EmailJobData {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export interface BulkImportJobData {
  userId: string;
  filePath: string;
  type: 'employees';
}

export interface ExportJobData {
  userId: string;
  type: 'employees';
  format: 'csv' | 'xlsx';
  filters?: any;
}

export interface AuditCleanupJobData {
  retentionDays: number;
}

export class BullQueueService {
  private emailQueue: Queue<EmailJobData>;
  private bulkImportQueue: Queue<BulkImportJobData>;
  private exportQueue: Queue<ExportJobData>;
  private auditCleanupQueue: Queue<AuditCleanupJobData>;

  constructor(private readonly config: QueueConfig) {
    // Initialize queues
    this.emailQueue = new Bull<EmailJobData>('email', {
      redis: config.redis,
    });

    this.bulkImportQueue = new Bull<BulkImportJobData>('bulk-import', {
      redis: config.redis,
    });

    this.exportQueue = new Bull<ExportJobData>('export', {
      redis: config.redis,
    });

    this.auditCleanupQueue = new Bull<AuditCleanupJobData>('audit-cleanup', {
      redis: config.redis,
    });
  }

  // Email Queue Methods
  async addEmailJob(data: EmailJobData, options?: JobOptions): Promise<Job<EmailJobData>> {
    return this.emailQueue.add(data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      ...options,
    });
  }

  processEmailJobs(processor: (job: Job<EmailJobData>) => Promise<any>): void {
    this.emailQueue.process(5, processor); // Process 5 jobs concurrently
  }

  // Bulk Import Queue Methods
  async addBulkImportJob(data: BulkImportJobData, options?: JobOptions): Promise<Job<BulkImportJobData>> {
    return this.bulkImportQueue.add(data, {
      attempts: 2,
      timeout: 600000, // 10 minutes timeout
      ...options,
    });
  }

  processBulkImportJobs(processor: (job: Job<BulkImportJobData>) => Promise<any>): void {
    this.bulkImportQueue.process(1, processor); // Process 1 job at a time
  }

  // Export Queue Methods
  async addExportJob(data: ExportJobData, options?: JobOptions): Promise<Job<ExportJobData>> {
    return this.exportQueue.add(data, {
      attempts: 2,
      timeout: 300000, // 5 minutes timeout
      ...options,
    });
  }

  processExportJobs(processor: (job: Job<ExportJobData>) => Promise<any>): void {
    this.exportQueue.process(2, processor); // Process 2 jobs concurrently
  }

  // Audit Cleanup Queue Methods
  async addAuditCleanupJob(data: AuditCleanupJobData, options?: JobOptions): Promise<Job<AuditCleanupJobData>> {
    return this.auditCleanupQueue.add(data, {
      repeat: {
        cron: '0 2 * * *', // Run daily at 2 AM
      },
      ...options,
    });
  }

  processAuditCleanupJobs(processor: (job: Job<AuditCleanupJobData>) => Promise<any>): void {
    this.auditCleanupQueue.process(processor);
  }

  // General methods
  async closeAll(): Promise<void> {
    await Promise.all([
      this.emailQueue.close(),
      this.bulkImportQueue.close(),
      this.exportQueue.close(),
      this.auditCleanupQueue.close(),
    ]);
  }

  getQueues() {
    return {
      email: this.emailQueue,
      bulkImport: this.bulkImportQueue,
      export: this.exportQueue,
      auditCleanup: this.auditCleanupQueue,
    };
  }
}
