# Development Guide

This guide provides a detailed roadmap for completing the RBAC Employee Management System. It outlines what has been implemented and what remains to be done.

## 📊 Implementation Status

### ✅ Backend - Completed (60%)

#### Domain Layer (100%)
- ✅ Value Objects
  - `Email.vo.ts` - Email validation and formatting
  - `Password.vo.ts` - Password strength validation
  - `PhoneNumber.vo.ts` - Phone number validation

- ✅ Entities
  - `User.entity.ts` - User business logic
  - `Role.entity.ts` - Role hierarchy logic
  - `Permission.entity.ts` - Permission matching
  - `Employee.entity.ts` - Employee lifecycle management

- ✅ Repository Interfaces
  - `IUserRepository.ts`
  - `IRoleRepository.ts`
  - `IPermissionRepository.ts`
  - `IEmployeeRepository.ts`
  - `IAuditLogRepository.ts`

- ✅ Service Interfaces
  - `IAuthService.ts` - Authentication contracts
  - `ICacheService.ts` - Caching contracts

#### Infrastructure Layer (100%)
- ✅ Database
  - `schema.prisma` - Complete database schema
  - `UserRepository.ts` - User data access
  - `RoleRepository.ts` - Role data access
  - `PermissionRepository.ts` - Permission data access
  - `EmployeeRepository.ts` - Employee data access
  - `AuditLogRepository.ts` - Audit log data access

- ✅ Services
  - `RedisCache.ts` - Redis caching implementation
  - `BullQueue.ts` - Background job queue
  - `CloudinaryStorage.ts` - File upload handling
  - `SocketManager.ts` - WebSocket management
  - `EmailProvider.ts` - Email sending

- ✅ Seeds
  - Complete seed data for roles, permissions, and sample users

#### Application Layer (40%)
- ✅ Services
  - `AuthService.ts` - JWT and password hashing

- ✅ DTOs
  - Auth DTOs (Login, Register, RefreshToken)
  - Role DTOs (Create, Update, List)
  - Employee DTOs (Create, Update, List, Stats)

- ✅ Use Cases (Examples)
  - `LoginUseCase.ts`
  - `CreateRoleUseCase.ts`
  - `CreateEmployeeUseCase.ts`

- ❌ **TODO: Complete remaining use cases**

#### Presentation Layer (50%)
- ✅ Middlewares
  - `authenticate.ts` - JWT authentication
  - `authorize.ts` - Permission checking
  - `validateRequest.ts` - Zod validation
  - `errorHandler.ts` - Global error handling
  - `rateLimiter.ts` - Rate limiting

- ✅ Validators
  - `auth.validator.ts`
  - `role.validator.ts`
  - `employee.validator.ts`

- ✅ Controllers (Partial)
  - `AuthController.ts` (example)

- ❌ **TODO: Complete controllers, routes, and server setup**

### ❌ Frontend - Not Started (0%)

All frontend components need to be implemented. See detailed checklist below.

### ✅ DevOps (80%)
- ✅ Docker Compose configuration
- ✅ Backend Dockerfile (multi-stage)
- ✅ Frontend Dockerfile (multi-stage)
- ✅ Environment variable templates
- ❌ CI/CD pipeline configuration

---

## 🎯 Completion Checklist

### Backend Tasks

#### 1. Complete Use Cases

Create the following use cases in `backend/src/application/use-cases/`:

**Auth Use Cases**
- [ ] `RefreshTokenUseCase.ts` - Refresh JWT tokens
- [ ] `LogoutUseCase.ts` - Invalidate refresh tokens
- [ ] `ForgotPasswordUseCase.ts` - Password reset request
- [ ] `ResetPasswordUseCase.ts` - Reset password with token

**Role Use Cases**
- [ ] `GetAllRolesUseCase.ts` - List roles with pagination
- [ ] `GetRoleByIdUseCase.ts` - Get single role
- [ ] `UpdateRoleUseCase.ts` - Update role details
- [ ] `DeleteRoleUseCase.ts` - Delete role (check constraints)
- [ ] `AssignPermissionsUseCase.ts` - Assign permissions to role

**Employee Use Cases**
- [ ] `GetAllEmployeesUseCase.ts` - List with filters
- [ ] `GetEmployeeByIdUseCase.ts` - Get single employee
- [ ] `UpdateEmployeeUseCase.ts` - Update employee
- [ ] `DeleteEmployeeUseCase.ts` - Delete employee
- [ ] `AssignRoleUseCase.ts` - Assign role to employee
- [ ] `UpdateEmployeeStatusUseCase.ts` - Change status
- [ ] `GetEmployeeSubordinatesUseCase.ts` - Get team members
- [ ] `BulkImportEmployeesUseCase.ts` - CSV/Excel import
- [ ] `ExportEmployeesUseCase.ts` - Generate export file

**Permission Use Cases**
- [ ] `GetAllPermissionsUseCase.ts` - List all permissions
- [ ] `CreatePermissionUseCase.ts` - Create new permission

**Audit Log Use Cases**
- [ ] `GetAuditLogsUseCase.ts` - List audit logs with filters
- [ ] `GetUserAuditLogsUseCase.ts` - Get logs for specific user

#### 2. Complete Controllers

Create controllers in `backend/src/presentation/http/controllers/`:

- [ ] Complete `AuthController.ts` (refresh, logout, etc.)
- [ ] `RoleController.ts` - All role operations
- [ ] `EmployeeController.ts` - All employee operations
- [ ] `PermissionController.ts` - Permission management
- [ ] `AuditLogController.ts` - Audit log viewing

#### 3. Create Routes

Create route files in `backend/src/presentation/http/routes/`:

- [ ] `auth.routes.ts` - Wire auth endpoints
- [ ] `roles.routes.ts` - Wire role endpoints
- [ ] `employees.routes.ts` - Wire employee endpoints
- [ ] `permissions.routes.ts` - Wire permission endpoints
- [ ] `audit-logs.routes.ts` - Wire audit log endpoints

Example route structure:
```typescript
import express from 'express';
import { AuthController } from '../controllers/AuthController';
import { validateRequest } from '../middlewares/validateRequest';
import { loginSchema, registerSchema } from '../validators/auth.validator';
import { authLimiter } from '../middlewares/rateLimiter';

export const createAuthRoutes = (authController: AuthController) => {
  const router = express.Router();

  router.post('/login', authLimiter, validateRequest(loginSchema), authController.login);
  router.post('/register', authLimiter, validateRequest(registerSchema), authController.register);
  // ... more routes

  return router;
};
```

#### 4. Create Main Server File

Create `backend/src/server.ts`:

- [ ] Initialize Express app
- [ ] Set up middleware (cors, helmet, compression, etc.)
- [ ] Create dependency injection container
- [ ] Wire all routes
- [ ] Set up error handling
- [ ] Initialize Socket.io
- [ ] Initialize Bull Queue processors
- [ ] Start HTTP server

Example structure:
```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';

// Initialize dependencies
const prisma = new PrismaClient();
const redisCache = new RedisCache({...});
const authService = new AuthService({...});

// Create repositories
const userRepository = new UserRepository(prisma);
// ... more repositories

// Create use cases
const loginUseCase = new LoginUseCase(...);
// ... more use cases

// Create controllers
const authController = new AuthController(loginUseCase, ...);
// ... more controllers

// Create Express app
const app = express();

// Apply middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// Mount routes
app.use('/api/v1/auth', createAuthRoutes(authController));
// ... more routes

// Error handling
app.use(errorHandler);

// Start server
const server = app.listen(PORT);

// Initialize Socket.io
const socketManager = new SocketManager(server, {...});
```

#### 5. Implement Job Processors

Create job processors in `backend/src/infrastructure/queue/processors/`:

- [ ] `EmailJobProcessor.ts` - Process email sending jobs
- [ ] `BulkImportJobProcessor.ts` - Process employee imports
- [ ] `ExportJobProcessor.ts` - Generate export files
- [ ] `AuditCleanupJobProcessor.ts` - Clean old audit logs

#### 6. Add Swagger Documentation

- [ ] Install swagger dependencies
- [ ] Create swagger configuration
- [ ] Add JSDoc comments to controllers
- [ ] Generate OpenAPI spec
- [ ] Mount Swagger UI at `/api/v1/docs`

#### 7. Add Logging

Create `backend/src/infrastructure/logger/`:

- [ ] `winston.config.ts` - Winston configuration
- [ ] Set up log rotation
- [ ] Add request logging middleware
- [ ] Log errors and audit events

#### 8. Write Tests

Create tests in `backend/tests/`:

**Unit Tests**
- [ ] Test all entities
- [ ] Test all value objects
- [ ] Test all use cases (with mocked repositories)
- [ ] Test services

**Integration Tests**
- [ ] Test repository implementations
- [ ] Test API endpoints with test database
- [ ] Test authentication flow
- [ ] Test authorization checks

**E2E Tests**
- [ ] Test complete user journeys
- [ ] Test employee creation workflow
- [ ] Test role assignment flow

---

### Frontend Tasks

#### 1. Project Setup

- [ ] Install all dependencies
- [ ] Configure Tailwind CSS
- [ ] Set up NextUI provider
- [ ] Create global styles
- [ ] Configure TypeScript paths

#### 2. Create API Client

Create `frontend/lib/api/`:

- [ ] `axios-instance.ts` - Configured Axios instance with interceptors
- [ ] `endpoints.ts` - API endpoint constants
- [ ] `auth.api.ts` - Auth API methods
- [ ] `roles.api.ts` - Role API methods
- [ ] `employees.api.ts` - Employee API methods
- [ ] `permissions.api.ts` - Permission API methods

Example:
```typescript
// axios-instance.ts
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Request interceptor - add auth token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Try to refresh token
      // If refresh fails, redirect to login
    }
    return Promise.reject(error);
  }
);
```

#### 3. State Management

Create `frontend/lib/store/`:

- [ ] `authStore.ts` - User auth state with Zustand
- [ ] `roleStore.ts` - Selected role state
- [ ] `employeeStore.ts` - Employee filters state

Create `frontend/lib/hooks/`:

- [ ] `useAuth.ts` - Auth operations with TanStack Query
- [ ] `useRoles.ts` - Role CRUD operations
- [ ] `useEmployees.ts` - Employee CRUD operations
- [ ] `usePermissions.ts` - Permission fetching
- [ ] `useSocket.ts` - Socket.io connection

#### 4. Authentication Pages

Create in `frontend/app/(auth)/`:

- [ ] `login/page.tsx` - Login form
- [ ] `register/page.tsx` - Registration form (if enabled)
- [ ] `layout.tsx` - Auth layout (centered card)

#### 5. Dashboard Layout

Create in `frontend/app/(dashboard)/`:

- [ ] `layout.tsx` - Main dashboard layout with sidebar
- [ ] `dashboard/page.tsx` - Dashboard home with stats
- [ ] Create `components/layout/Sidebar.tsx`
- [ ] Create `components/layout/Header.tsx`
- [ ] Create `components/layout/Navigation.tsx`

#### 6. Role Management Pages

Create in `frontend/app/(dashboard)/roles/`:

- [ ] `page.tsx` - Roles list page
- [ ] `create/page.tsx` - Create role form
- [ ] `[id]/page.tsx` - View role details
- [ ] `[id]/edit/page.tsx` - Edit role form

Create components in `components/`:
- [ ] `RoleTable.tsx` - Data table for roles
- [ ] `RoleForm.tsx` - Reusable role form
- [ ] `PermissionMatrix.tsx` - Permission assignment UI
- [ ] `RoleCard.tsx` - Role summary card

#### 7. Employee Management Pages

Create in `frontend/app/(dashboard)/employees/`:

- [ ] `page.tsx` - Employees list with filters
- [ ] `create/page.tsx` - Create employee form
- [ ] `[id]/page.tsx` - View employee profile
- [ ] `[id]/edit/page.tsx` - Edit employee form

Create components:
- [ ] `EmployeeTable.tsx` - Data table with sorting/filtering
- [ ] `EmployeeForm.tsx` - Multi-step employee form
- [ ] `EmployeeFilters.tsx` - Advanced filter panel
- [ ] `EmployeeCard.tsx` - Employee card view
- [ ] `BulkImportDialog.tsx` - CSV/Excel upload modal
- [ ] `ProfilePhotoUpload.tsx` - Image upload component
- [ ] `EmployeeStats.tsx` - Dashboard statistics

#### 8. Common UI Components

Create in `frontend/components/ui/`:

- [ ] `Button.tsx` - Custom button variants
- [ ] `Input.tsx` - Form input with validation
- [ ] `Select.tsx` - Custom select component
- [ ] `Modal.tsx` - Reusable modal dialog
- [ ] `Table.tsx` - Base table component
- [ ] `DataTable/` - Advanced data table with pagination
- [ ] `LoadingSpinner.tsx` - Loading indicator
- [ ] `ErrorBoundary.tsx` - Error boundary component
- [ ] `Toast.tsx` - Toast notifications (use Sonner)

#### 9. Real-time Features

- [ ] Set up Socket.io client connection
- [ ] Listen for role update events
- [ ] Listen for employee events
- [ ] Show toast notifications for updates
- [ ] Invalidate queries on real-time updates

#### 10. Forms and Validation

- [ ] Create Zod schemas for all forms
- [ ] Set up React Hook Form
- [ ] Add form error handling
- [ ] Add loading states
- [ ] Add success messages

#### 11. Write Frontend Tests

Create in `frontend/__tests__/`:

- [ ] Test authentication flow
- [ ] Test role CRUD operations
- [ ] Test employee CRUD operations
- [ ] Test form validation
- [ ] Test error handling
- [ ] Test real-time updates

---

### DevOps Tasks

#### 1. CI/CD Pipeline

Create `.github/workflows/`:

- [ ] `backend-ci.yml` - Backend testing and linting
- [ ] `frontend-ci.yml` - Frontend testing and linting
- [ ] `deploy.yml` - Automated deployment

Example GitHub Actions:
```yaml
name: Backend CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'

      - name: Install dependencies
        run: cd backend && npm ci

      - name: Run linting
        run: cd backend && npm run lint

      - name: Run tests
        run: cd backend && npm test
```

#### 2. Production Configuration

- [ ] Create production environment files
- [ ] Set up PM2 ecosystem config
- [ ] Configure Nginx reverse proxy
- [ ] Set up SSL certificates
- [ ] Configure database backups
- [ ] Set up monitoring (e.g., Sentry, DataDog)

#### 3. Deployment Documentation

Create deployment guides:

- [ ] `docs/DEPLOYMENT.md` - General deployment guide
- [ ] `docs/DEPLOY_VERCEL.md` - Vercel deployment for frontend
- [ ] `docs/DEPLOY_RAILWAY.md` - Railway deployment for backend
- [ ] `docs/DEPLOY_AWS.md` - AWS deployment guide

---

## 🔧 Quick Start Development

### 1. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database URL

# Start database
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:15-alpine
docker run -d -p 6379:6379 redis:7-alpine

# Run migrations and seed
npx prisma migrate dev
npm run prisma:seed

# Start development server
npm run dev
```

### 2. Test the API

```bash
# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"Admin@123"}'
```

### 3. Set up the frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

---

## 📚 Key Implementation Patterns

### Use Case Pattern

```typescript
export class CreateEmployeeUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly employeeRepo: IEmployeeRepository,
    private readonly authService: IAuthService
  ) {}

  async execute(request: CreateEmployeeDTO): Promise<EmployeeResponseDTO> {
    // 1. Validate
    // 2. Create entities
    // 3. Call repositories
    // 4. Create audit log
    // 5. Emit events (optional)
    // 6. Return DTO
  }
}
```

### Repository Pattern

```typescript
export class EmployeeRepository implements IEmployeeRepository {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string): Promise<EmployeeEntity | null> {
    const data = await this.prisma.employee.findUnique({ where: { id } });
    return data ? this.toDomain(data) : null;
  }

  private toDomain(data: any): EmployeeEntity {
    // Convert Prisma model to domain entity
  }
}
```

### Controller Pattern

```typescript
export class EmployeeController {
  constructor(private createEmployeeUseCase: CreateEmployeeUseCase) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createEmployeeUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
```

---

## 🐛 Common Issues and Solutions

### Issue: Prisma Client not generated
```bash
npx prisma generate
```

### Issue: Migration fails
```bash
# Reset database (development only!)
npx prisma migrate reset
```

### Issue: Redis connection fails
```bash
# Check if Redis is running
docker ps | grep redis
```

### Issue: Port already in use
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9
```

---

## 📈 Next Steps

1. **Start with backend completion**
   - Complete all use cases
   - Wire up controllers and routes
   - Test all endpoints with Postman/Thunder Client

2. **Move to frontend**
   - Set up authentication pages first
   - Then build dashboard and layouts
   - Implement role management
   - Finally implement employee management

3. **Add testing**
   - Write tests as you implement features
   - Aim for >80% coverage

4. **Deploy**
   - Deploy backend to Railway/Render
   - Deploy frontend to Vercel
   - Configure environment variables

---

## 📞 Getting Help

- Review the README.md for general information
- Check Prisma docs for database queries
- Review Express.js docs for routing
- Check Next.js 15 docs for App Router patterns
- Review Clean Architecture principles

**Good luck with the implementation! 🚀**
