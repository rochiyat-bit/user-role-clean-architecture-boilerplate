/**
 * Database Seeder
 * Seeds initial data for roles, permissions, and sample employees
 */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Create Permissions
  console.log('Creating permissions...');
  const permissions = await Promise.all([
    // Employee permissions
    prisma.permission.upsert({
      where: { resource_action: { resource: 'employees', action: 'create' } },
      update: {},
      create: {
        resource: 'employees',
        action: 'create',
        description: 'Create new employees',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'employees', action: 'read' } },
      update: {},
      create: {
        resource: 'employees',
        action: 'read',
        description: 'View employee details',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'employees', action: 'update' } },
      update: {},
      create: {
        resource: 'employees',
        action: 'update',
        description: 'Update employee information',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'employees', action: 'delete' } },
      update: {},
      create: {
        resource: 'employees',
        action: 'delete',
        description: 'Delete employees',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'employees', action: 'export' } },
      update: {},
      create: {
        resource: 'employees',
        action: 'export',
        description: 'Export employee data',
      },
    }),
    // Role permissions
    prisma.permission.upsert({
      where: { resource_action: { resource: 'roles', action: 'create' } },
      update: {},
      create: {
        resource: 'roles',
        action: 'create',
        description: 'Create new roles',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'roles', action: 'read' } },
      update: {},
      create: {
        resource: 'roles',
        action: 'read',
        description: 'View role details',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'roles', action: 'update' } },
      update: {},
      create: {
        resource: 'roles',
        action: 'update',
        description: 'Update role information',
      },
    }),
    prisma.permission.upsert({
      where: { resource_action: { resource: 'roles', action: 'delete' } },
      update: {},
      create: {
        resource: 'roles',
        action: 'delete',
        description: 'Delete roles',
      },
    }),
    // Permission management
    prisma.permission.upsert({
      where: { resource_action: { resource: 'permissions', action: 'manage' } },
      update: {},
      create: {
        resource: 'permissions',
        action: 'manage',
        description: 'Manage permissions',
      },
    }),
    // Audit log permissions
    prisma.permission.upsert({
      where: { resource_action: { resource: 'audit_logs', action: 'read' } },
      update: {},
      create: {
        resource: 'audit_logs',
        action: 'read',
        description: 'View audit logs',
      },
    }),
  ]);

  console.log(`Created ${permissions.length} permissions`);

  // Create Roles
  console.log('Creating roles...');

  // Get all permission IDs for Super Admin
  const allPermissionIds = permissions.map((p) => ({ id: p.id }));

  const superAdminRole = await prisma.role.upsert({
    where: { name: 'Super Admin' },
    update: {},
    create: {
      name: 'Super Admin',
      description: 'Full system access with all permissions',
      level: 4,
      isSystem: true,
      permissions: {
        connect: allPermissionIds,
      },
    },
  });

  // Admin role - most permissions except system-level changes
  const adminPermissions = permissions.filter(
    (p) => p.resource !== 'permissions' || p.action !== 'manage'
  );
  const adminRole = await prisma.role.upsert({
    where: { name: 'Admin' },
    update: {},
    create: {
      name: 'Admin',
      description: 'Administrative access to manage employees and roles',
      level: 3,
      isSystem: true,
      permissions: {
        connect: adminPermissions.map((p) => ({ id: p.id })),
      },
    },
  });

  // Manager role - can manage employees in their department
  const managerPermissions = permissions.filter(
    (p) =>
      p.resource === 'employees' && ['read', 'update', 'export'].includes(p.action)
  );
  const managerRole = await prisma.role.upsert({
    where: { name: 'Manager' },
    update: {},
    create: {
      name: 'Manager',
      description: 'Can manage team members and view employee data',
      level: 2,
      isSystem: true,
      permissions: {
        connect: managerPermissions.map((p) => ({ id: p.id })),
      },
    },
  });

  // Employee role - basic access
  const employeePermissions = permissions.filter(
    (p) => p.resource === 'employees' && p.action === 'read'
  );
  const employeeRole = await prisma.role.upsert({
    where: { name: 'Employee' },
    update: {},
    create: {
      name: 'Employee',
      description: 'Basic employee access',
      level: 1,
      isSystem: true,
      permissions: {
        connect: employeePermissions.map((p) => ({ id: p.id })),
      },
    },
  });

  console.log('Created 4 roles');

  // Create Super Admin User
  console.log('Creating super admin user...');
  const hashedPassword = await bcrypt.hash('Admin@123', 12);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@company.com' },
    update: {},
    create: {
      email: 'admin@company.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      isActive: true,
      emailVerified: true,
    },
  });

  const adminEmployee = await prisma.employee.upsert({
    where: { userId: adminUser.id },
    update: {},
    create: {
      userId: adminUser.id,
      employeeCode: 'EMP001',
      department: 'Administration',
      position: 'System Administrator',
      joinDate: new Date(),
      roleId: superAdminRole.id,
      status: 'ACTIVE',
    },
  });

  console.log('Super admin created:');
  console.log('Email: admin@company.com');
  console.log('Password: Admin@123');

  // Create sample employees
  console.log('Creating sample employees...');

  const sampleUsers = [
    {
      email: 'manager@company.com',
      firstName: 'John',
      lastName: 'Manager',
      employeeCode: 'EMP002',
      department: 'Engineering',
      position: 'Engineering Manager',
      roleId: managerRole.id,
    },
    {
      email: 'employee1@company.com',
      firstName: 'Alice',
      lastName: 'Smith',
      employeeCode: 'EMP003',
      department: 'Engineering',
      position: 'Senior Developer',
      roleId: employeeRole.id,
    },
    {
      email: 'employee2@company.com',
      firstName: 'Bob',
      lastName: 'Johnson',
      employeeCode: 'EMP004',
      department: 'Marketing',
      position: 'Marketing Specialist',
      roleId: employeeRole.id,
    },
  ];

  for (const userData of sampleUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        password: hashedPassword, // All use same password for demo
        firstName: userData.firstName,
        lastName: userData.lastName,
        isActive: true,
        emailVerified: true,
      },
    });

    await prisma.employee.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        employeeCode: userData.employeeCode,
        department: userData.department,
        position: userData.position,
        joinDate: new Date(),
        roleId: userData.roleId,
        status: 'ACTIVE',
      },
    });
  }

  console.log(`Created ${sampleUsers.length} sample employees`);
  console.log('All sample accounts use password: Admin@123');

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
