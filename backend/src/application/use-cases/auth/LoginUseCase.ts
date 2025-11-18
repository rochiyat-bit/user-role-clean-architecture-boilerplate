/**
 * Login Use Case
 * Handles user authentication
 */

import { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository';
import { IEmployeeRepository } from '../../../domain/interfaces/repositories/IEmployeeRepository';
import { IAuthService } from '../../../domain/interfaces/services/IAuthService';
import { IAuditLogRepository } from '../../../domain/interfaces/repositories/IAuditLogRepository';
import { Email } from '../../../domain/value-objects/Email.vo';
import { LoginRequestDTO, LoginResponseDTO } from '../../dto/auth/LoginDTO';

export class LoginUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly employeeRepository: IEmployeeRepository,
    private readonly authService: IAuthService,
    private readonly auditLogRepository: IAuditLogRepository
  ) {}

  async execute(request: LoginRequestDTO, ipAddress?: string, userAgent?: string): Promise<LoginResponseDTO> {
    // Find user by email
    const email = new Email(request.email);
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error('Account is inactive');
    }

    // Verify password
    const isPasswordValid = await this.authService.comparePassword(
      request.password,
      user.password.getValue()
    );

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Get employee data
    const employee = await this.employeeRepository.findByUserId(user.id);

    // Generate tokens
    const tokens = this.authService.generateTokenPair({
      userId: user.id,
      email: user.email.getValue(),
      roleId: employee?.roleId,
    });

    // Update last login
    user.updateLastLogin();
    await this.userRepository.update(user);

    // Create audit log
    await this.auditLogRepository.create({
      userId: user.id,
      action: 'LOGIN',
      resource: 'auth',
      resourceId: user.id,
      ipAddress,
      userAgent,
      changes: null,
    });

    return {
      user: {
        id: user.id,
        email: user.email.getValue(),
        firstName: user.firstName,
        lastName: user.lastName,
        isActive: user.isActive,
      },
      tokens: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
      employee: employee
        ? {
            id: employee.id,
            employeeCode: employee.employeeCode,
            department: employee.department,
            position: employee.position,
          }
        : undefined,
    };
  }
}
