# Collexus - College Portal Platform

A modern, multi-tenant college portal platform built with Spring Boot 3 and Next.js 14.

## 🎯 Day-1 Objectives (Completed)

- ✅ Mono-repo created: `frontend/` (Next.js 14 + Tailwind + shadcn/ui) and `backend/` (Spring Boot 3 + Postgres + Flyway + Actuator)
- ✅ Local infra running via Docker Compose (Postgres + S3 emulator)
- ✅ Flyway V1 migration applied (creates `college_config` and seed data)
- ✅ Next.js public landing renders with college branding pulled from backend on SSR
- ✅ `/actuator/health` endpoint reachable and shown in frontend "System status" chip
- ✅ Basic tenant config resolved from env (stubbed to one college)

## 🗂 Repository Structure

```
collexus/
├── frontend/          # Next.js 14 + Tailwind + shadcn/ui
├── backend/           # Spring Boot 3 + JPA + Flyway
├── infra/             # Docker Compose for local development
│   └── docker-compose.yml
├── .editorconfig      # Consistent coding style
├── .gitignore         # Git exclusions
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Java 21 (OpenJDK)
- Docker + Docker Compose
- Maven

### 1. Start Infrastructure

```bash
cd infra
docker compose up -d
```

This starts:
- PostgreSQL 16 on port 5433
- MinIO (S3 emulator) on ports 9000-9001

### 2. Start Backend

```bash
cd backend
./mvnw spring-boot:run
```

The backend will:
- Connect to PostgreSQL
- Run Flyway migrations (creates `college_config` table)
- Start on port 8081
- Expose endpoints:
  - `/actuator/health` - Health check
  - `/branding/config` - College branding configuration

### 3. Start Frontend

```bash
cd frontend
npm run dev
```

The frontend will:
- Start on port 3000
- Fetch branding from backend on SSR
- Display health status in header
- Support dark/light theme toggle

## 🧪 Testing Endpoints

### Backend Health Check
```bash
curl http://localhost:8081/actuator/health
```

### Branding Configuration
```bash
curl http://localhost:8081/branding/config
```

### Frontend
Open http://localhost:3000 in your browser

## 📊 Database Schema

### college_config Table
- `id` - Primary key
- `tenant_key` - Unique tenant identifier
- `name` - College name
- `logo_url` - Logo image URL
- `primary_color` - Primary brand color (hex)
- `domain` - College domain
- `theme` - JSON theme configuration
- `created_at`, `updated_at` - Timestamps

## 🔧 Configuration

### Backend (application.yml)
- Database: `localhost:5433/collexus`
- Port: 8081
- Default tenant: `demo`

### Frontend (.env.local)
- API Base URL: `http://localhost:8081`

## 🎨 Features

### Day-1 Complete
- ✅ Multi-tenant branding system
- ✅ Database migrations with Flyway
- ✅ Health monitoring with Spring Actuator
- ✅ SSR data fetching in Next.js
- ✅ Theme toggle (dark/light)
- ✅ Responsive UI with Tailwind CSS

### Coming in Day-2
- 🔒 Spring Security JWT authentication
- 👥 User management and RBAC
- 🛡️ Protected routes
- 🔐 Login/register pages

## 🐛 Troubleshooting

### Port Conflicts
- Backend: Change port in `backend/src/main/resources/application.yml`
- Database: Change port in `infra/docker-compose.yml`

### Database Connection
- Ensure PostgreSQL is running: `docker compose ps`
- Check connection string in `application.yml`

### Frontend Build Issues
- Clear Next.js cache: `rm -rf .next`
- Reinstall dependencies: `npm ci`

## 📝 Development Commands

```bash
# Backend
./mvnw clean compile
./mvnw spring-boot:run
./mvnw test

# Frontend
npm run dev
npm run build
npm run lint

# Infrastructure
docker compose up -d
docker compose down
docker compose logs -f
```

## 🔄 Git Workflow

### Conventional Commits
```
feat(frontend): add SSR branding fetch
chore(backend): add flyway v1 and branding endpoint
fix(backend): resolve port conflict
docs: update README with Day-1 instructions
```

## 📚 Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Java**: 21 (OpenJDK)
- **Database**: PostgreSQL 16
- **ORM**: Spring Data JPA + Hibernate
- **Migrations**: Flyway
- **Security**: Spring Security
- **Build**: Maven

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Query
- **Forms**: React Hook Form + Zod
- **Build**: npm

### Infrastructure
- **Database**: PostgreSQL 16 (Docker)
- **Storage**: MinIO (S3-compatible)
- **Orchestration**: Docker Compose

## 🎉 Day-1 Success Criteria

- [x] Infrastructure services healthy
- [x] Database migrations applied
- [x] Backend endpoints responding
- [x] Frontend rendering with backend data
- [x] Health status visible in UI
- [x] Theme toggle working
- [x] All components building successfully

## 🚀 Next Steps (Day-2)

1. **Authentication System**
   - JWT token generation and validation
   - User entity and repository
   - Login/register endpoints

2. **Frontend Auth**
   - Protected route middleware
   - Auth context and hooks
   - Login/register pages

3. **Security Hardening**
   - CORS configuration
   - Rate limiting
   - Input validation

---

**Status**: Day-1 Complete ✅  
**Next Milestone**: Authentication & RBAC (Day-2)

