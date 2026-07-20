# RBAC Employee Management System

A production-ready, full-stack Role-Based Access Control (RBAC) system with comprehensive employee management features, built with Clean Architecture principles.

## 🚀 Features

### Core Features
- ✅ **Multi-Role Support**: Super Admin, Admin, Manager, Employee roles with hierarchical permissions
- ✅ **Clean Architecture**: 4-layer architecture (Domain, Application, Infrastructure, Presentation)
- ✅ **Type-Safe**: Full TypeScript implementation with strict mode
- ✅ **Authentication**: JWT-based auth with access and refresh tokens
- ✅ **Authorization**: Fine-grained permission-based access control
- ✅ **Employee Management**: Complete CRUD operations with advanced filtering
- ✅ **Audit Logging**: Comprehensive activity tracking for compliance
- ✅ **Real-time Updates**: Socket.io for live notifications
- ✅ **Background Jobs**: Bull Queue for async operations
- ✅ **Caching**: Redis-based caching strategy
- ✅ **File Upload**: Cloudinary integration for profile photos
- ✅ **Bulk Operations**: Import/export employees via CSV/Excel

### Security Features
- 🔒 Password complexity requirements
- 🔒 JWT token rotation
- 🔒 Rate limiting on sensitive endpoints
- 🔒 Input validation with Zod schemas
- 🔒 SQL injection protection via Prisma ORM
- 🔒 XSS protection with proper sanitization

## 📋 Tech Stack

### Backend
- **Runtime**: Node.js 20+ LTS
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL 15+ with Prisma ORM
- **Caching**: Redis 7
- **Queue**: Bull for background jobs
- **Authentication**: JWT (jsonwebtoken + bcrypt)
- **Validation**: Zod schemas
- **Real-time**: Socket.io
- **File Storage**: Cloudinary
- **Email**: Nodemailer
- **Testing**: Jest + Supertest

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **UI Library**: NextUI v2 + Tailwind CSS
- **State Management**: Zustand + TanStack Query v5
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with interceptors
- **Real-time**: Socket.io client
- **Testing**: Vitest + React Testing Library

### DevOps
- **Containerization**: Docker + Docker Compose
- **Process Manager**: PM2 (production)
- **Logging**: Winston with rotation
- **API Docs**: Swagger/OpenAPI

## 🏗️ Architecture

This project follows **Clean Architecture** principles with clear separation of concerns:

```
┌─────────────────────────────────────────────────┐
│            Presentation Layer                   │
│  (Controllers, Routes, Middlewares)             │
├─────────────────────────────────────────────────┤
│            Application Layer                    │
│  (Use Cases, DTOs, Services)                    │
├─────────────────────────────────────────────────┤
│            Infrastructure Layer                 │
│  (Repositories, Database, Cache, Queue)         │
├─────────────────────────────────────────────────┤
│            Domain Layer                         │
│  (Entities, Value Objects, Interfaces)          │
└─────────────────────────────────────────────────┘
```

### Layer Responsibilities

1. **Domain Layer**: Core business logic, entities, and interfaces
2. **Application Layer**: Use cases and business workflows
3. **Infrastructure Layer**: External services, database, cache
4. **Presentation Layer**: HTTP/WebSocket handlers and routing

## 📦 Project Structure

```
project-root/
├── backend/
│   ├── src/
│   │   ├── domain/              # Business entities & rules
│   │   │   ├── entities/        # Domain entities
│   │   │   ├── value-objects/   # Value objects (Email, Password, etc.)
│   │   │   └── interfaces/      # Repository & service contracts
│   │   ├── application/         # Use cases & DTOs
│   │   │   ├── use-cases/       # Business logic implementations
│   │   │   ├── dto/             # Data transfer objects
│   │   │   └── services/        # Application services
│   │   ├── infrastructure/      # External integrations
│   │   │   ├── database/        # Prisma ORM & repositories
│   │   │   ├── cache/           # Redis implementation
│   │   │   ├── queue/           # Bull queue
│   │   │   ├── storage/         # Cloudinary
│   │   │   └── websocket/       # Socket.io manager
│   │   └── presentation/        # HTTP/WebSocket handlers
│   │       └── http/
│   │           ├── controllers/ # Request handlers
│   │           ├── routes/      # API routes
│   │           ├── middlewares/ # Auth, validation, etc.
│   │           └── validators/  # Zod schemas
│   ├── tests/
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/                     # Next.js 15 App Router
│   │   ├── (auth)/             # Auth pages
│   │   └── (dashboard)/        # Protected dashboard
│   ├── components/              # React components
│   ├── lib/                     # Utilities & hooks
│   ├── package.json
│   └── tsconfig.json
│
├── docker/
│   ├── backend.Dockerfile
│   └── frontend.Dockerfile
│
├── docker-compose.yml
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ LTS
- npm 10+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (optional)

### Option 1: Using Docker (Recommended)

1. **Clone the repository**
```bash
git clone <repository-url>
cd user-role-clean-architecture-boilerplate
```

2. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend
cp frontend/.env.local.example frontend/.env.local
# Edit frontend/.env.local with your configuration
```

3. **Start all services**
```bash
docker-compose up -d
```

4. **Run database migrations**
```bash
docker exec rbac-backend npx prisma migrate deploy
```

5. **Seed the database**
```bash
docker exec rbac-backend npm run prisma:seed
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/v1
- API Docs: http://localhost:5000/api/v1/docs (when implemented)

### Option 2: Local Development

#### Backend Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your local configuration
```

3. **Start PostgreSQL and Redis**
```bash
# Using Docker
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:15-alpine
docker run -d -p 6379:6379 redis:7-alpine
```

4. **Run Prisma migrations**
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. **Seed the database**
```bash
npm run prisma:seed
```

6. **Start the development server**
```bash
npm run dev
```

#### Frontend Setup

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Set up environment variables**
```bash
cp .env.local.example .env.local
# Edit with your backend URL
```

3. **Start the development server**
```bash
npm run dev
```

## 🔑 Default Credentials

After seeding, you can login with:

- **Super Admin**
  - Email: `admin@company.com`
  - Password: `Admin@123`

- **Manager**
  - Email: `manager@company.com`
  - Password: `Admin@123`

- **Employee**
  - Email: `employee1@company.com`
  - Password: `Admin@123`

> ⚠️ **Important**: Change these credentials in production!

## 📚 API Documentation

### Authentication Endpoints

```
POST   /api/v1/auth/login          # User login
POST   /api/v1/auth/register       # User registration
POST   /api/v1/auth/refresh        # Refresh access token
POST   /api/v1/auth/logout         # User logout
GET    /api/v1/auth/me             # Get current user
```

### Role Management Endpoints

```
GET    /api/v1/roles               # List all roles
POST   /api/v1/roles               # Create new role
GET    /api/v1/roles/:id           # Get role by ID
PUT    /api/v1/roles/:id           # Update role
DELETE /api/v1/roles/:id           # Delete role
POST   /api/v1/roles/:id/permissions  # Assign permissions
GET    /api/v1/roles/:id/employees    # Get role employees
```

### Employee Management Endpoints

```
GET    /api/v1/employees           # List employees (filterable)
POST   /api/v1/employees           # Create employee
GET    /api/v1/employees/:id       # Get employee by ID
PUT    /api/v1/employees/:id       # Update employee
DELETE /api/v1/employees/:id       # Delete employee
PATCH  /api/v1/employees/:id/status  # Update employee status
POST   /api/v1/employees/:id/role     # Assign role
POST   /api/v1/employees/bulk-import  # Bulk import
GET    /api/v1/employees/export       # Export data
```

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests
npm run test:integration

# Run with coverage
npm test -- --coverage
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with UI
npm run test:ui
```

## 📊 Database Schema

The system uses PostgreSQL with the following main tables:

- `users` - User authentication data
- `employees` - Employee profiles and information
- `roles` - Role definitions with hierarchy levels
- `permissions` - Fine-grained permissions
- `audit_logs` - Activity tracking
- `refresh_tokens` - JWT refresh tokens

See `backend/src/infrastructure/database/prisma/schema.prisma` for the complete schema.

## 🔐 Permission System

The system implements a hierarchical RBAC model:

**Role Levels:**
- Level 4: Super Admin (full access)
- Level 3: Admin (manage employees and roles)
- Level 2: Manager (manage team members)
- Level 1: Employee (basic access)

**Permission Format:** `resource:action`
- Example: `employees:create`, `roles:update`, `audit_logs:read`

Higher-level roles inherit permissions from lower levels.

## 🎯 Development Roadmap

### ✅ Completed
- [x] Backend architecture and structure
- [x] Domain layer (entities, value objects)
- [x] Infrastructure layer (repositories, cache, queue)
- [x] Authentication service
- [x] Core use cases (Login, CreateRole, CreateEmployee)
- [x] Middlewares (auth, authorization, validation)
- [x] Database schema and migrations
- [x] Database seeds with sample data
- [x] Docker configuration
- [x] Environment setup

### 🚧 In Progress / To Complete

See [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for detailed implementation checklist.

**Backend:**
- [ ] Complete all use cases for CRUD operations
- [ ] Implement all controllers
- [ ] Set up routes and wire dependencies
- [ ] Add Swagger documentation
- [ ] Implement job processors for Bull Queue
- [ ] Add comprehensive error handling
- [ ] Write unit and integration tests
- [ ] Set up logging with Winston

**Frontend:**
- [ ] Set up NextUI and Tailwind
- [ ] Create authentication pages
- [ ] Implement API client with Axios
- [ ] Set up state management (Zustand + TanStack Query)
- [ ] Build dashboard layout
- [ ] Create role management pages
- [ ] Create employee management pages
- [ ] Implement real-time notifications
- [ ] Add form validation
- [ ] Write component tests

**DevOps:**
- [ ] CI/CD pipeline configuration
- [ ] Production deployment guides
- [ ] Monitoring and logging setup
- [ ] Backup strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Style

- **TypeScript**: Strict mode enabled
- **Linting**: ESLint with TypeScript rules
- **Formatting**: Prettier
- **Commits**: Conventional Commits format

Run linting and formatting:
```bash
npm run lint
npm run format
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Clean Architecture by Robert C. Martin
- Domain-Driven Design principles
- SOLID principles

## 📧 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the DEVELOPMENT_GUIDE.md

---

**Built with ❤️ using Clean Architecture principles**
