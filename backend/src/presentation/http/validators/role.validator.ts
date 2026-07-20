/**
 * Role Validation Schemas
 */

import { z } from 'zod';

export const createRoleSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Role name is required').max(50, 'Role name is too long'),
    description: z.string().optional(),
    level: z.number().int().min(1).max(4, 'Level must be between 1 and 4'),
  }),
});

export const updateRoleSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid role ID'),
  }),
  body: z.object({
    name: z.string().min(1).max(50).optional(),
    description: z.string().optional(),
    level: z.number().int().min(1).max(4).optional(),
  }),
});

export const assignPermissionsSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid role ID'),
  }),
  body: z.object({
    permissionIds: z.array(z.string().uuid()).min(1, 'At least one permission is required'),
  }),
});

export const getRoleSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid role ID'),
  }),
});
