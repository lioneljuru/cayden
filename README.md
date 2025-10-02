# Medical Supply Tracker

A comprehensive fullstack web application that connects suppliers, pharmacies, hospitals, and individuals to track, optimize, and deliver medical supplies. The system supports both integration mode (plug into existing supplier APIs) and standalone mode (provide a full stock management dashboard).

## 🏗️ Architecture

- **Frontend**: Next.js 14 with TypeScript, TailwindCSS, and shadcn/ui
- **Backend**: NestJS with TypeScript, PostgreSQL, and Redis
- **AI Service**: Python FastAPI with OpenAI integration
- **Database**: PostgreSQL for relational data, Redis for caching
- **Deployment**: Docker containers with docker-compose

## 🚀 Features

### Core Functionality
- **Real-time medicine search** by patients/doctors
- **AI-driven stock availability tracking**
- **AI-powered inventory optimization** & demand forecasting
- **Dual operational modes**:
  - Integration Mode: Sync with supplier APIs
  - Standalone Mode: Manual stock management dashboard

### User Roles
- **Suppliers**: Manage stock and supply data
- **Pharmacies**: Track and update inventory
- **Hospitals**: Request medicines, monitor availability
- **Patients/Doctors**: Search for nearest pharmacy with required medicine

### AI Features
- Continuous stock monitoring
- Redistribution suggestions across pharmacies/hospitals
- Seasonal demand pattern learning
- Automated restock recommendations

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- Docker and Docker Compose
- PostgreSQL 15+
- Redis 7+

### Development Setup

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd medical-supply-tracker
npm install
```

2. **Set up environment variables**:
```bash
# Create .env files for each service
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
cp ai-service/.env.example ai-service/.env
```

3. **Start with Docker Compose**:
```bash
npm run docker:up
```

4. **Or run in development mode**:
```bash
npm run dev
```

### Services
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **AI Service**: http://localhost:8001
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 📁 Project Structure

```
medical-supply-tracker/
├── backend/                 # NestJS API server
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── medicines/      # Medicine management
│   │   ├── inventory/      # Stock management
│   │   ├── suppliers/      # Supplier integration
│   │   └── search/         # Search functionality
│   └── Dockerfile
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # Reusable components
│   │   ├── lib/           # Utilities and config
│   │   └── types/         # TypeScript types
│   └── Dockerfile
├── ai-service/            # Python FastAPI AI service
│   ├── app/
│   │   ├── agents/        # AI agents
│   │   ├── models/        # ML models
│   │   └── services/      # Business logic
│   └── Dockerfile
├── docker-compose.yml     # Container orchestration
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/medical_supply_tracker
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key
AI_SERVICE_URL=http://localhost:8001
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8001
```

#### AI Service (.env)
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/medical_supply_tracker
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=your-openai-api-key
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run specific test suites
npm run test:backend
npm run test:frontend
npm run test:ai
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Docker Deployment
```bash
npm run docker:build
npm run docker:up
```

## 📊 Database Schema

The system uses PostgreSQL with the following main entities:
- **Users** (Suppliers, Pharmacies, Hospitals, Patients/Doctors)
- **Medicines** (Drug information, categories, dosages)
- **Inventory** (Stock levels, locations, expiration dates)
- **Transactions** (Stock movements, orders, deliveries)
- **Suppliers** (API configurations, integration settings)

## 🔒 Security & Compliance

- **HIPAA/GDPR compliance** for sensitive medical data
- **JWT-based authentication** with role-based access control
- **Data encryption** at rest and in transit
- **Audit logging** for all data modifications
- **API rate limiting** and request validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions, please open an issue in the repository or contact the development team.
