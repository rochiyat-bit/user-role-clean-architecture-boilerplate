/**
 * Role Repository Implementation
 * Implements role data persistence using Prisma
 */

import { PrismaClient } from '@prisma/client';
import { IRoleRepository, FindAllRolesOptions } from '../../../domain/interfaces/repositories/IRoleRepository';
import { RoleEntity } from '../../../domain/entities/Role.entity';
import { PermissionEntity } from '../../../domain/entities/Permission.entity';

export class RoleRepository implements IRoleRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<RoleEntity | null> {
    const role = await this.prisma.role.findUnique({ where: { id } });
    return role ? this.toDomain(role) : null;
  }

  async findByName(name: string): Promise<RoleEntity | null> {
    const role = await this.prisma.role.findUnique({ where: { name } });
    return role ? this.toDomain(role) : null;
  }

  async findAll(options: FindAllRolesOptions = {}): Promise<{ roles: RoleEntity[]; total: number }> {
    const {
      page = 1,
      limit = 20,
      search,
      level,
      isSystem,
      sortBy = 'level',
      sortOrder = 'desc',
    } = options;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (level !== undefined) {
      where.level = level;
    }

    if (isSystem !== undefined) {
      where.isSystem = isSystem;
    }

    const [roles, total] = await Promise.all([
      this.prisma.role.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.role.count({ where }),
    ]);

    return {
      roles: roles.map((role) => this.toDomain(role)),
      total,
    };
  }

  async create(role: RoleEntity): Promise<RoleEntity> {
    const created = await this.prisma.role.create({
      data: {
        id: role.id,
        name: role.name,
        description: role.description,
        level: role.level,
        isSystem: role.isSystem,
      },
    });

    return this.toDomain(created);
  }

  async update(role: RoleEntity): Promise<RoleEntity> {
    const updated = await this.prisma.role.update({
      where: { id: role.id },
      data: {
        name: role.name,
        description: role.description,
        level: role.level,
        updatedAt: new Date(),
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.role.delete({ where: { id } });
  }

  async exists(name: string): Promise<boolean> {
    const count = await this.prisma.role.count({ where: { name } });
    return count > 0;
  }

  async assignPermissions(roleId: string, permissionIds: string[]): Promise<void> {
    await this.prisma.role.update({
      where: { id: roleId },
      data: {
        permissions: {
          connect: permissionIds.map((id) => ({ id })),
        },
      },
    });
  }

  async removePermissions(roleId: string, permissionIds: string[]): Promise<void> {
    await this.prisma.role.update({
      where: { id: roleId },
      data: {
        permissions: {
          disconnect: permissionIds.map((id) => ({ id })),
        },
      },
    });
  }

  async getPermissions(roleId: string): Promise<PermissionEntity[]> {
    const role = await this.prisma.role.findUnique({
      where: { id: roleId },
      include: { permissions: true },
    });

    if (!role) {
      return [];
    }

    return role.permissions.map((permission) => this.permissionToDomain(permission));
  }

  async hasPermission(roleId: string, resource: string, action: string): Promise<boolean> {
    const count = await this.prisma.role.count({
      where: {
        id: roleId,
        permissions: {
          some: {
            resource,
            action,
          },
        },
      },
    });

    return count > 0;
  }

  private toDomain(role: any): RoleEntity {
    return RoleEntity.reconstitute({
      id: role.id,
      name: role.name,
      description: role.description,
      level: role.level,
      isSystem: role.isSystem,
      createdAt: role.createdAt,
      updatedAt: role.updatedAt,
    });
  }

  private permissionToDomain(permission: any): PermissionEntity {
    return PermissionEntity.reconstitute({
      id: permission.id,
      resource: permission.resource,
      action: permission.action,
      description: permission.description,
      createdAt: permission.createdAt,
    });
  }
}
