/**
 * Role Entity
 * Represents a role with hierarchical level and permissions
 */

export interface RoleProps {
  id: string;
  name: string;
  description: string | null;
  level: number; // 4=Super Admin, 3=Admin, 2=Manager, 1=Employee
  isSystem: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum RoleLevel {
  EMPLOYEE = 1,
  MANAGER = 2,
  ADMIN = 3,
  SUPER_ADMIN = 4,
}

export class RoleEntity {
  private constructor(private props: RoleProps) {}

  static create(props: Omit<RoleProps, 'id' | 'createdAt' | 'updatedAt'>): RoleEntity {
    return new RoleEntity({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static reconstitute(props: RoleProps): RoleEntity {
    return new RoleEntity(props);
  }

  // Getters
  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string | null {
    return this.props.description;
  }

  get level(): number {
    return this.props.level;
  }

  get isSystem(): boolean {
    return this.props.isSystem;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  // Business logic methods
  updateDetails(name: string, description: string | null): void {
    if (this.props.isSystem) {
      throw new Error('Cannot modify system roles');
    }
    this.props.name = name;
    this.props.description = description;
    this.touch();
  }

  updateLevel(level: number): void {
    if (this.props.isSystem) {
      throw new Error('Cannot modify system role level');
    }
    if (level < 1 || level > 4) {
      throw new Error('Role level must be between 1 and 4');
    }
    this.props.level = level;
    this.touch();
  }

  hasHigherOrEqualLevel(other: RoleEntity): boolean {
    return this.props.level >= other.props.level;
  }

  canManage(other: RoleEntity): boolean {
    return this.props.level > other.props.level;
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.props.id,
      name: this.props.name,
      description: this.props.description,
      level: this.props.level,
      isSystem: this.props.isSystem,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
