/**
 * Role Repository Interface
 * Defines the contract for role data persistence operations
 */

import { RoleEntity } from '../../entities/Role.entity';
import { PermissionEntity } from '../../entities/Permission.entity';

export interface IRoleRepository {
  findById(id: string): Promise<RoleEntity | null>;
  findByName(name: string): Promise<RoleEntity | null>;
  findAll(options?: FindAllRolesOptions): Promise<{ roles: RoleEntity[]; total: number }>;
  create(role: RoleEntity): Promise<RoleEntity>;
  update(role: RoleEntity): Promise<RoleEntity>;
  delete(id: string): Promise<void>;
  exists(name: string): Promise<boolean>;

  // Permission operations
  assignPermissions(roleId: string, permissionIds: string[]): Promise<void>;
  removePermissions(roleId: string, permissionIds: string[]): Promise<void>;
  getPermissions(roleId: string): Promise<PermissionEntity[]>;
  hasPermission(roleId: string, resource: string, action: string): Promise<boolean>;
}

export interface FindAllRolesOptions {
  page?: number;
  limit?: number;
  search?: string;
  level?: number;
  isSystem?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
