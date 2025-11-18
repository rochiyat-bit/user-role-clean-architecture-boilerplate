/**
 * Permission Repository Implementation
 * Implements permission data persistence using Prisma
 */

import { PrismaClient } from '@prisma/client';
import { IPermissionRepository, FindAllPermissionsOptions } from '../../../domain/interfaces/repositories/IPermissionRepository';
import { PermissionEntity } from '../../../domain/entities/Permission.entity';

export class PermissionRepository implements IPermissionRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<PermissionEntity | null> {
    const permission = await this.prisma.permission.findUnique({ where: { id } });
    return permission ? this.toDomain(permission) : null;
  }

  async findByResourceAndAction(resource: string, action: string): Promise<PermissionEntity | null> {
    const permission = await this.prisma.permission.findUnique({
      where: {
        resource_action: { resource, action },
      },
    });
    return permission ? this.toDomain(permission) : null;
  }

  async findAll(options: FindAllPermissionsOptions = {}): Promise<{ permissions: PermissionEntity[]; total: number }> {
    const {
      page = 1,
      limit = 100,
      resource,
      action,
      sortBy = 'resource',
      sortOrder = 'asc',
    } = options;

    const where: any = {};

    if (resource) {
      where.resource = resource;
    }

    if (action) {
      where.action = action;
    }

    const [permissions, total] = await Promise.all([
      this.prisma.permission.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.permission.count({ where }),
    ]);

    return {
      permissions: permissions.map((permission) => this.toDomain(permission)),
      total,
    };
  }

  async findByIds(ids: string[]): Promise<PermissionEntity[]> {
    const permissions = await this.prisma.permission.findMany({
      where: { id: { in: ids } },
    });

    return permissions.map((permission) => this.toDomain(permission));
  }

  async create(permission: PermissionEntity): Promise<PermissionEntity> {
    const created = await this.prisma.permission.create({
      data: {
        id: permission.id,
        resource: permission.resource,
        action: permission.action,
        description: permission.description,
      },
    });

    return this.toDomain(created);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.permission.delete({ where: { id } });
  }

  async exists(resource: string, action: string): Promise<boolean> {
    const count = await this.prisma.permission.count({
      where: {
        resource,
        action,
      },
    });
    return count > 0;
  }

  private toDomain(permission: any): PermissionEntity {
    return PermissionEntity.reconstitute({
      id: permission.id,
      resource: permission.resource,
      action: permission.action,
      description: permission.description,
      createdAt: permission.createdAt,
    });
  }
}
