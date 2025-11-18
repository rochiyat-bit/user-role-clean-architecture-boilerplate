/**
 * Employee Repository Interface
 * Defines the contract for employee data persistence operations
 */

import { EmployeeEntity, EmployeeStatus } from '../../entities/Employee.entity';

export interface IEmployeeRepository {
  findById(id: string): Promise<EmployeeEntity | null>;
  findByUserId(userId: string): Promise<EmployeeEntity | null>;
  findByEmployeeCode(employeeCode: string): Promise<EmployeeEntity | null>;
  findAll(options?: FindAllEmployeesOptions): Promise<{ employees: EmployeeEntity[]; total: number }>;
  findSubordinates(managerId: string): Promise<EmployeeEntity[]>;
  create(employee: EmployeeEntity): Promise<EmployeeEntity>;
  update(employee: EmployeeEntity): Promise<EmployeeEntity>;
  delete(id: string): Promise<void>;
  exists(employeeCode: string): Promise<boolean>;

  // Bulk operations
  createMany(employees: EmployeeEntity[]): Promise<EmployeeEntity[]>;

  // Statistics
  countByDepartment(): Promise<{ department: string; count: number }[]>;
  countByStatus(): Promise<{ status: EmployeeStatus; count: number }[]>;
  countByRole(): Promise<{ roleId: string; roleName: string; count: number }[]>;
}

export interface FindAllEmployeesOptions {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  position?: string;
  status?: EmployeeStatus;
  roleId?: string;
  managerId?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
