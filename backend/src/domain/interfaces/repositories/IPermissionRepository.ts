/**
 * Permission Repository Interface
 * Defines the contract for permission data persistence operations
 */

import { PermissionEntity } from '../../entities/Permission.entity';

export interface IPermissionRepository {
  findById(id: string): Promise<PermissionEntity | null>;
  findByResourceAndAction(resource: string, action: string): Promise<PermissionEntity | null>;
  findAll(options?: FindAllPermissionsOptions): Promise<{ permissions: PermissionEntity[]; total: number }>;
  findByIds(ids: string[]): Promise<PermissionEntity[]>;
  create(permission: PermissionEntity): Promise<PermissionEntity>;
  delete(id: string): Promise<void>;
  exists(resource: string, action: string): Promise<boolean>;
}

export interface FindAllPermissionsOptions {
  page?: number;
  limit?: number;
  resource?: string;
  action?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
