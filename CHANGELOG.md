# Changelog

All notable changes to the Medical Supply Tracker project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Current Project State
- Frontend: Next.js 14 with TypeScript, TailwindCSS, and shadcn/ui
- Backend: NestJS with TypeScript, PostgreSQL, and Redis
- AI Service: Python FastAPI with OpenAI integration
- Database: PostgreSQL for relational data, Redis for caching
- Deployment: Docker containers with docker-compose

### Added
- Initial project setup with three main components:
  - Frontend (Next.js)
  - Backend (NestJS)
  - AI Service (FastAPI)
- Docker configuration for all services
- Database schema and models
- Authentication system
- API endpoints for core functionality

### Fixed
- [2025-09-30] Fixed PostgreSQL authentication error by updating database credentials in backend/.env file
- [2025-10-01] Fixed database connection issue in Docker environment by changing connection string from localhost to service name (postgres) in backend/.env
- [2025-10-01] Fixed backend startup error with GraphQL by creating a custom Docker image without GraphQL dependencies. Previous unsuccessful attempts included:
  - Removing GraphQL files from the source code
  - Removing GraphQL configuration from app.module.ts
  - Removing GraphQL dependencies from package.json
  - Modifying Dockerfile to uninstall GraphQL packages
  - Forcefully removing GraphQL files from node_modules and dist folders
- [2025-10-01] Fixed database connection error "getaddrinfo ENOTFOUND postgres" by ensuring all services are started with docker-compose to properly connect to the postgres container