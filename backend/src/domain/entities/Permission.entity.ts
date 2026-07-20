/**
 * Permission Entity
 * Represents a permission for resource-action pair
 */

export interface PermissionProps {
  id: string;
  resource: string;
  action: string;
  description: string | null;
  createdAt: Date;
}

export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  EXPORT = 'export',
  IMPORT = 'import',
  MANAGE = 'manage', // Full access
}

export enum PermissionResource {
  EMPLOYEES = 'employees',
  ROLES = 'roles',
  PERMISSIONS = 'permissions',
  AUDIT_LOGS = 'audit_logs',
  USERS = 'users',
}

export class PermissionEntity {
  private constructor(private props: PermissionProps) {}

  static create(props: Omit<PermissionProps, 'id' | 'createdAt'>): PermissionEntity {
    return new PermissionEntity({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    });
  }

  static reconstitute(props: PermissionProps): PermissionEntity {
    return new PermissionEntity(props);
  }

  // Getters
  get id(): string {
    return this.props.id;
  }

  get resource(): string {
    return this.props.resource;
  }

  get action(): string {
    return this.props.action;
  }

  get description(): string | null {
    return this.props.description;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  // Business logic methods
  get key(): string {
    return `${this.props.resource}:${this.props.action}`;
  }

  matches(resource: string, action: string): boolean {
    return this.props.resource === resource && this.props.action === action;
  }

  isManagePermission(): boolean {
    return this.props.action === PermissionAction.MANAGE;
  }

  toJSON() {
    return {
      id: this.props.id,
      resource: this.props.resource,
      action: this.props.action,
      description: this.props.description,
      key: this.key,
      createdAt: this.props.createdAt,
    };
  }
}
