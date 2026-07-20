/**
 * Employee Validation Schemas
 */

import { z } from 'zod';

export const createEmployeeSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/\d/, 'Password must contain at least one number'),
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    employeeCode: z.string().min(1, 'Employee code is required'),
    department: z.string().min(1, 'Department is required'),
    position: z.string().min(1, 'Position is required'),
    phoneNumber: z.string().optional(),
    dateOfBirth: z.string().datetime().optional(),
    joinDate: z.string().datetime('Invalid join date'),
    address: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    postalCode: z.string().optional(),
    salary: z.number().positive().optional(),
    managerId: z.string().uuid().optional(),
    roleId: z.string().uuid().optional(),
  }),
});

export const updateEmployeeSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid employee ID'),
  }),
  body: z.object({
    firstName: z.string().min(1).optional(),
    lastName: z.string().min(1).optional(),
    department: z.string().min(1).optional(),
    position: z.string().min(1).optional(),
    phoneNumber: z.string().optional(),
    dateOfBirth: z.string().datetime().optional(),
    joinDate: z.string().datetime().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    postalCode: z.string().optional(),
    salary: z.number().positive().optional(),
    managerId: z.string().uuid().optional(),
    roleId: z.string().uuid().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']).optional(),
  }),
});

export const getEmployeeSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid employee ID'),
  }),
});
