/**
 * Role Data Transfer Objects
 */

export interface CreateRoleRequestDTO {
  name: string;
  description?: string;
  level: number;
}

export interface UpdateRoleRequestDTO {
  name?: string;
  description?: string;
  level?: number;
}

export interface RoleResponseDTO {
  id: string;
  name: string;
  description: string | null;
  level: number;
  isSystem: boolean;
  createdAt: Date;
  updatedAt: Date;
  permissions?: PermissionDTO[];
}

export interface PermissionDTO {
  id: string;
  resource: string;
  action: string;
  description: string | null;
  key: string;
}

export interface AssignPermissionsRequestDTO {
  permissionIds: string[];
}

export interface RoleListResponseDTO {
  roles: RoleResponseDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
