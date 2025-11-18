/**
 * Employee Data Transfer Objects
 */

export interface CreateEmployeeRequestDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  employeeCode: string;
  department: string;
  position: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  joinDate: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  salary?: number;
  managerId?: string;
  roleId?: string;
}

export interface UpdateEmployeeRequestDTO {
  firstName?: string;
  lastName?: string;
  department?: string;
  position?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  joinDate?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  salary?: number;
  managerId?: string;
  roleId?: string;
  status?: string;
}

export interface EmployeeResponseDTO {
  id: string;
  employeeCode: string;
  department: string;
  position: string;
  phoneNumber: string | null;
  dateOfBirth: Date | null;
  joinDate: Date;
  address: string | null;
  city: string | null;
  country: string | null;
  postalCode: string | null;
  profilePhoto: string | null;
  salary: number | null;
  managerId: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
  };
  role?: {
    id: string;
    name: string;
    level: number;
  };
  manager?: {
    id: string;
    employeeCode: string;
    user: {
      firstName: string;
      lastName: string;
    };
  };
}

export interface EmployeeListResponseDTO {
  employees: EmployeeResponseDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface EmployeeStatsDTO {
  totalEmployees: number;
  activeEmployees: number;
  byDepartment: { department: string; count: number }[];
  byStatus: { status: string; count: number }[];
  byRole: { roleId: string; roleName: string; count: number }[];
}
