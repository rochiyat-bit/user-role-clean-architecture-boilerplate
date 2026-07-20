/**
 * Create Employee Use Case
 * Handles employee creation with user account
 */

import { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository';
import { IEmployeeRepository } from '../../../domain/interfaces/repositories/IEmployeeRepository';
import { IAuthService } from '../../../domain/interfaces/services/IAuthService';
import { IAuditLogRepository } from '../../../domain/interfaces/repositories/IAuditLogRepository';
import { UserEntity } from '../../../domain/entities/User.entity';
import { EmployeeEntity } from '../../../domain/entities/Employee.entity';
import { Email } from '../../../domain/value-objects/Email.vo';
import { Password } from '../../../domain/value-objects/Password.vo';
import { PhoneNumber } from '../../../domain/value-objects/PhoneNumber.vo';
import { CreateEmployeeRequestDTO, EmployeeResponseDTO } from '../../dto/employees/EmployeeDTO';

export class CreateEmployeeUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly employeeRepository: IEmployeeRepository,
    private readonly authService: IAuthService,
    private readonly auditLogRepository: IAuditLogRepository
  ) {}

  async execute(request: CreateEmployeeRequestDTO, createdBy: string): Promise<EmployeeResponseDTO> {
    // Validate email doesn't exist
    const email = new Email(request.email);
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Validate employee code doesn't exist
    const existingEmployee = await this.employeeRepository.findByEmployeeCode(request.employeeCode);
    if (existingEmployee) {
      throw new Error('Employee with this code already exists');
    }

    // Create user entity
    const hashedPassword = await this.authService.hashPassword(request.password);
    const user = UserEntity.create({
      email,
      password: Password.createHashed(hashedPassword),
      firstName: request.firstName,
      lastName: request.lastName,
      isActive: true,
      emailVerified: false,
      lastLogin: null,
    });

    // Save user
    const savedUser = await this.userRepository.create(user);

    // Create employee entity
    const employee = EmployeeEntity.create({
      userId: savedUser.id,
      employeeCode: request.employeeCode,
      department: request.department,
      position: request.position,
      phoneNumber: request.phoneNumber ? new PhoneNumber(request.phoneNumber) : null,
      dateOfBirth: request.dateOfBirth ? new Date(request.dateOfBirth) : null,
      joinDate: new Date(request.joinDate),
      address: request.address || null,
      city: request.city || null,
      country: request.country || null,
      postalCode: request.postalCode || null,
      profilePhoto: null,
      salary: request.salary || null,
      managerId: request.managerId || null,
      roleId: request.roleId || null,
      status: 'ACTIVE' as any,
    });

    // Save employee
    const savedEmployee = await this.employeeRepository.create(employee);

    // Create audit log
    await this.auditLogRepository.create({
      userId: createdBy,
      action: 'CREATE_EMPLOYEE',
      resource: 'employee',
      resourceId: savedEmployee.id,
      ipAddress: null,
      userAgent: null,
      changes: { created: savedEmployee.toJSON() },
    });

    // Return response
    return {
      id: savedEmployee.id,
      employeeCode: savedEmployee.employeeCode,
      department: savedEmployee.department,
      position: savedEmployee.position,
      phoneNumber: savedEmployee.phoneNumber?.getValue() || null,
      dateOfBirth: savedEmployee.dateOfBirth,
      joinDate: savedEmployee.joinDate,
      address: savedEmployee.address,
      city: savedEmployee.city,
      country: savedEmployee.country,
      postalCode: savedEmployee.postalCode,
      profilePhoto: savedEmployee.profilePhoto,
      salary: savedEmployee.salary,
      managerId: savedEmployee.managerId,
      status: savedEmployee.status,
      createdAt: savedEmployee.createdAt,
      updatedAt: savedEmployee.updatedAt,
      user: {
        id: savedUser.id,
        email: savedUser.email.getValue(),
        firstName: savedUser.firstName,
        lastName: savedUser.lastName,
        isActive: savedUser.isActive,
      },
    };
  }
}
