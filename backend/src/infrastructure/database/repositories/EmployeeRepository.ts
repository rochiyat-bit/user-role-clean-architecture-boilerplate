/**
 * Employee Repository Implementation
 * Implements employee data persistence using Prisma
 */

import { PrismaClient } from '@prisma/client';
import { IEmployeeRepository, FindAllEmployeesOptions } from '../../../domain/interfaces/repositories/IEmployeeRepository';
import { EmployeeEntity, EmployeeStatus } from '../../../domain/entities/Employee.entity';
import { PhoneNumber } from '../../../domain/value-objects/PhoneNumber.vo';

export class EmployeeRepository implements IEmployeeRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<EmployeeEntity | null> {
    const employee = await this.prisma.employee.findUnique({ where: { id } });
    return employee ? this.toDomain(employee) : null;
  }

  async findByUserId(userId: string): Promise<EmployeeEntity | null> {
    const employee = await this.prisma.employee.findUnique({ where: { userId } });
    return employee ? this.toDomain(employee) : null;
  }

  async findByEmployeeCode(employeeCode: string): Promise<EmployeeEntity | null> {
    const employee = await this.prisma.employee.findUnique({ where: { employeeCode } });
    return employee ? this.toDomain(employee) : null;
  }

  async findAll(options: FindAllEmployeesOptions = {}): Promise<{ employees: EmployeeEntity[]; total: number }> {
    const {
      page = 1,
      limit = 20,
      search,
      department,
      position,
      status,
      roleId,
      managerId,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = options;

    const where: any = {};

    if (search) {
      where.OR = [
        { employeeCode: { contains: search, mode: 'insensitive' } },
        { user: {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' } },
            { lastName: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
          ],
        }},
        { department: { contains: search, mode: 'insensitive' } },
        { position: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (department) {
      where.department = department;
    }

    if (position) {
      where.position = position;
    }

    if (status) {
      where.status = status;
    }

    if (roleId) {
      where.roleId = roleId;
    }

    if (managerId) {
      where.managerId = managerId;
    }

    const [employees, total] = await Promise.all([
      this.prisma.employee.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.employee.count({ where }),
    ]);

    return {
      employees: employees.map((employee) => this.toDomain(employee)),
      total,
    };
  }

  async findSubordinates(managerId: string): Promise<EmployeeEntity[]> {
    const subordinates = await this.prisma.employee.findMany({
      where: { managerId },
    });

    return subordinates.map((employee) => this.toDomain(employee));
  }

  async create(employee: EmployeeEntity): Promise<EmployeeEntity> {
    const created = await this.prisma.employee.create({
      data: {
        id: employee.id,
        userId: employee.userId,
        employeeCode: employee.employeeCode,
        department: employee.department,
        position: employee.position,
        phoneNumber: employee.phoneNumber?.getValue() || null,
        dateOfBirth: employee.dateOfBirth,
        joinDate: employee.joinDate,
        address: employee.address,
        city: employee.city,
        country: employee.country,
        postalCode: employee.postalCode,
        profilePhoto: employee.profilePhoto,
        salary: employee.salary,
        managerId: employee.managerId,
        roleId: employee.roleId,
        status: employee.status,
      },
    });

    return this.toDomain(created);
  }

  async update(employee: EmployeeEntity): Promise<EmployeeEntity> {
    const updated = await this.prisma.employee.update({
      where: { id: employee.id },
      data: {
        department: employee.department,
        position: employee.position,
        phoneNumber: employee.phoneNumber?.getValue() || null,
        dateOfBirth: employee.dateOfBirth,
        joinDate: employee.joinDate,
        address: employee.address,
        city: employee.city,
        country: employee.country,
        postalCode: employee.postalCode,
        profilePhoto: employee.profilePhoto,
        salary: employee.salary,
        managerId: employee.managerId,
        roleId: employee.roleId,
        status: employee.status,
        updatedAt: new Date(),
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.employee.delete({ where: { id } });
  }

  async exists(employeeCode: string): Promise<boolean> {
    const count = await this.prisma.employee.count({ where: { employeeCode } });
    return count > 0;
  }

  async createMany(employees: EmployeeEntity[]): Promise<EmployeeEntity[]> {
    const data = employees.map((employee) => ({
      id: employee.id,
      userId: employee.userId,
      employeeCode: employee.employeeCode,
      department: employee.department,
      position: employee.position,
      phoneNumber: employee.phoneNumber?.getValue() || null,
      dateOfBirth: employee.dateOfBirth,
      joinDate: employee.joinDate,
      address: employee.address,
      city: employee.city,
      country: employee.country,
      postalCode: employee.postalCode,
      profilePhoto: employee.profilePhoto,
      salary: employee.salary,
      managerId: employee.managerId,
      roleId: employee.roleId,
      status: employee.status,
    }));

    await this.prisma.employee.createMany({ data });

    // Fetch created employees
    const employeeCodes = employees.map((e) => e.employeeCode);
    const created = await this.prisma.employee.findMany({
      where: { employeeCode: { in: employeeCodes } },
    });

    return created.map((employee) => this.toDomain(employee));
  }

  async countByDepartment(): Promise<{ department: string; count: number }[]> {
    const result = await this.prisma.employee.groupBy({
      by: ['department'],
      _count: { id: true },
    });

    return result.map((item) => ({
      department: item.department,
      count: item._count.id,
    }));
  }

  async countByStatus(): Promise<{ status: EmployeeStatus; count: number }[]> {
    const result = await this.prisma.employee.groupBy({
      by: ['status'],
      _count: { id: true },
    });

    return result.map((item) => ({
      status: item.status as EmployeeStatus,
      count: item._count.id,
    }));
  }

  async countByRole(): Promise<{ roleId: string; roleName: string; count: number }[]> {
    const result = await this.prisma.employee.groupBy({
      by: ['roleId'],
      _count: { id: true },
      where: {
        roleId: { not: null },
      },
    });

    // Fetch role names
    const roleIds = result.map((item) => item.roleId!);
    const roles = await this.prisma.role.findMany({
      where: { id: { in: roleIds } },
      select: { id: true, name: true },
    });

    const roleMap = new Map(roles.map((role) => [role.id, role.name]));

    return result.map((item) => ({
      roleId: item.roleId!,
      roleName: roleMap.get(item.roleId!) || 'Unknown',
      count: item._count.id,
    }));
  }

  private toDomain(employee: any): EmployeeEntity {
    return EmployeeEntity.reconstitute({
      id: employee.id,
      userId: employee.userId,
      employeeCode: employee.employeeCode,
      department: employee.department,
      position: employee.position,
      phoneNumber: employee.phoneNumber ? new PhoneNumber(employee.phoneNumber) : null,
      dateOfBirth: employee.dateOfBirth,
      joinDate: employee.joinDate,
      address: employee.address,
      city: employee.city,
      country: employee.country,
      postalCode: employee.postalCode,
      profilePhoto: employee.profilePhoto,
      salary: employee.salary ? parseFloat(employee.salary.toString()) : null,
      managerId: employee.managerId,
      roleId: employee.roleId,
      status: employee.status as EmployeeStatus,
      createdAt: employee.createdAt,
      updatedAt: employee.updatedAt,
    });
  }
}
