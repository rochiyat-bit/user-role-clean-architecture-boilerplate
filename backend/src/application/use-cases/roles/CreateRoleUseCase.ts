/**
 * Create Role Use Case
 * Handles role creation with validation
 */

import { IRoleRepository } from '../../../domain/interfaces/repositories/IRoleRepository';
import { IAuditLogRepository } from '../../../domain/interfaces/repositories/IAuditLogRepository';
import { RoleEntity } from '../../../domain/entities/Role.entity';
import { CreateRoleRequestDTO, RoleResponseDTO } from '../../dto/roles/RoleDTO';

export class CreateRoleUseCase {
  constructor(
    private readonly roleRepository: IRoleRepository,
    private readonly auditLogRepository: IAuditLogRepository
  ) {}

  async execute(request: CreateRoleRequestDTO, userId: string): Promise<RoleResponseDTO> {
    // Check if role name already exists
    const existingRole = await this.roleRepository.findByName(request.name);
    if (existingRole) {
      throw new Error('Role with this name already exists');
    }

    // Validate level
    if (request.level < 1 || request.level > 4) {
      throw new Error('Role level must be between 1 and 4');
    }

    // Create role entity
    const role = RoleEntity.create({
      name: request.name,
      description: request.description || null,
      level: request.level,
      isSystem: false,
    });

    // Save to database
    const savedRole = await this.roleRepository.create(role);

    // Create audit log
    await this.auditLogRepository.create({
      userId,
      action: 'CREATE_ROLE',
      resource: 'role',
      resourceId: savedRole.id,
      ipAddress: null,
      userAgent: null,
      changes: { created: savedRole.toJSON() },
    });

    return savedRole.toJSON() as RoleResponseDTO;
  }
}
