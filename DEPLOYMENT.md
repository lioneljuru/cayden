# Medical Supply Tracker - Deployment Guide

This guide provides comprehensive instructions for deploying the Medical Supply Tracker system in various environments.

## 🏗️ Architecture Overview

The system consists of three main components:
- **Frontend**: Next.js 14 application (Port 3000)
- **Backend**: NestJS API server (Port 3001)
- **AI Service**: Python FastAPI service (Port 8001)
- **Database**: PostgreSQL (Port 5432)
- **Cache**: Redis (Port 6379)

## 📋 Prerequisites

### System Requirements
- **OS**: Linux, macOS, or Windows with WSL2
- **RAM**: Minimum 8GB (16GB recommended)
- **Storage**: 20GB free space
- **CPU**: 4 cores minimum

### Software Requirements
- **Docker**: 20.10+ and Docker Compose 2.0+
- **Node.js**: 18+ (for local development)
- **Python**: 3.11+ (for local development)
- **PostgreSQL**: 15+ (for local development)
- **Redis**: 7+ (for local development)

## 🚀 Quick Start with Docker

### 1. Clone and Setup
```bash
git clone <repository-url>
cd medical-supply-tracker
```

### 2. Environment Configuration
```bash
# Copy environment files
cp backend/env.example backend/.env
cp frontend/env.local.example frontend/.env.local
cp ai-service/.env.example ai-service/.env

# Edit environment files with your configuration
nano backend/.env
nano frontend/.env.local
nano ai-service/.env
```

### 3. Required Environment Variables

#### Backend (.env)
```env
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/medical_supply_tracker
REDIS_URL=redis://redis:6379
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
AI_SERVICE_URL=http://ai-service:8001
PORT=3001
NODE_ENV=production
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8001
```

#### AI Service (.env)
```env
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/medical_supply_tracker
REDIS_URL=redis://redis:6379
OPENAI_API_KEY=your-openai-api-key
```

### 4. Start Services
```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

### 5. Initialize Database
```bash
# Run database migrations
docker-compose exec backend npm run migration:run

# Or create initial data
docker-compose exec backend npm run seed:run
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **AI Service**: http://localhost:8001
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 🛠️ Development Setup

### Backend Development
```bash
cd backend
npm install
npm run start:dev
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### AI Service Development
```bash
cd ai-service
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8001
```

## 🐳 Docker Configuration

### Custom Docker Compose
```yaml
# docker-compose.override.yml
version: '3.8'

services:
  backend:
    environment:
      - NODE_ENV=development
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    environment:
      - NODE_ENV=development
    volumes:
      - ./frontend:/app
      - /app/node_modules

  ai-service:
    volumes:
      - ./ai-service:/app
```

### Production Configuration
```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  postgres:
    environment:
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backups:/backups

  redis:
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data

  backend:
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:${DB_PASSWORD}@postgres:5432/medical_supply_tracker
      - REDIS_URL=redis://:${REDIS_PASSWORD}@redis:6379
      - JWT_SECRET=${JWT_SECRET}
    restart: unless-stopped

  frontend:
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  ai-service:
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    restart: unless-stopped
```

## 🔧 Configuration

### Database Configuration
```sql
-- Create database
CREATE DATABASE medical_supply_tracker;

-- Create user (optional)
CREATE USER medtracker WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE medical_supply_tracker TO medtracker;
```

### Redis Configuration
```conf
# redis.conf
maxmemory 256mb
maxmemory-policy allkeys-lru
save 900 1
save 300 10
save 60 10000
```

### Nginx Configuration (Production)
```nginx
# /etc/nginx/sites-available/medical-supply-tracker
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /ai {
        proxy_pass http://localhost:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔒 Security Configuration

### SSL/TLS Setup
```bash
# Generate SSL certificates
sudo certbot --nginx -d your-domain.com

# Or use Let's Encrypt
sudo certbot certonly --standalone -d your-domain.com
```

### Environment Security
```bash
# Generate secure JWT secret
openssl rand -base64 64

# Generate database password
openssl rand -base64 32

# Generate Redis password
openssl rand -base64 32
```

### Firewall Configuration
```bash
# UFW configuration
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

## 📊 Monitoring and Logging

### Health Checks
```bash
# Check service health
curl http://localhost:3001/health
curl http://localhost:8001/health

# Check database connection
docker-compose exec postgres pg_isready -U postgres

# Check Redis connection
docker-compose exec redis redis-cli ping
```

### Logging Configuration
```yaml
# docker-compose.yml logging section
services:
  backend:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"

  frontend:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"

  ai-service:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

### Monitoring with Prometheus (Optional)
```yaml
# monitoring/docker-compose.monitoring.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
```

## 🔄 Backup and Recovery

### Database Backup
```bash
# Create backup
docker-compose exec postgres pg_dump -U postgres medical_supply_tracker > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore backup
docker-compose exec -T postgres psql -U postgres medical_supply_tracker < backup_file.sql
```

### Automated Backups
```bash
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
DB_NAME="medical_supply_tracker"

docker-compose exec postgres pg_dump -U postgres $DB_NAME > $BACKUP_DIR/backup_$DATE.sql
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

### Cron Job for Backups
```bash
# Add to crontab
0 2 * * * /path/to/backup.sh
```

## 🚀 Production Deployment

### 1. Server Preparation
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. Application Deployment
```bash
# Clone repository
git clone <repository-url>
cd medical-supply-tracker

# Configure environment
cp .env.production .env
nano .env

# Start services
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### 3. SSL Configuration
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com

# Test renewal
sudo certbot renew --dry-run
```

## 🔧 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check database logs
docker-compose logs postgres

# Test connection
docker-compose exec backend npm run typeorm query "SELECT 1"
```

#### Memory Issues
```bash
# Check memory usage
docker stats

# Increase memory limits in docker-compose.yml
services:
  backend:
    deploy:
      resources:
        limits:
          memory: 1G
```

#### Port Conflicts
```bash
# Check port usage
sudo netstat -tulpn | grep :3000
sudo netstat -tulpn | grep :3001
sudo netstat -tulpn | grep :8001

# Change ports in docker-compose.yml
```

### Performance Optimization

#### Database Optimization
```sql
-- Create indexes
CREATE INDEX idx_inventories_user_medicine ON inventories(user_id, medicine_id);
CREATE INDEX idx_transactions_medicine_date ON transactions(medicine_id, created_at);
CREATE INDEX idx_medicines_category ON medicines(category);
```

#### Redis Optimization
```conf
# redis.conf
maxmemory 512mb
maxmemory-policy allkeys-lru
tcp-keepalive 60
timeout 300
```

## 📞 Support

For deployment issues and support:
1. Check the logs: `docker-compose logs [service-name]`
2. Verify environment variables
3. Check network connectivity
4. Review the troubleshooting section above

## 🔄 Updates and Maintenance

### Updating the Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart services
docker-compose down
docker-compose up --build -d

# Run migrations
docker-compose exec backend npm run migration:run
```

### Regular Maintenance
```bash
# Clean up unused Docker resources
docker system prune -a

# Update base images
docker-compose pull
docker-compose up -d

# Monitor disk space
df -h
du -sh /var/lib/docker
```




