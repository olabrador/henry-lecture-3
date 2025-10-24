# Deployment Guide

This guide provides instructions for deploying the payment platform to various environments.

## Table of Contents

1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Production Deployment](#production-deployment)
4. [Environment Variables](#environment-variables)

## Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- npm or yarn

### Setup Steps

1. **Install dependencies**

```bash
npm run install:all
```

2. **Set up PostgreSQL database**

```bash
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

3. **Configure environment variables**

Copy `.env.example` to `.env` in each service directory and update values:

- `backend/payment-api/.env`
- `backend/user-api/.env`
- `backend/transaction-api/.env`
- `backend/notification-api/.env`
- `frontend/.env`

4. **Start all services**

```bash
npm run start:all
```

Or start services individually:

```bash
npm run dev:payment
npm run dev:user
npm run dev:transaction
npm run dev:notification
npm run dev:frontend
```

### Service URLs

- Frontend: http://localhost:3000
- Payment API: http://localhost:3001
- User API: http://localhost:3002
- Transaction API: http://localhost:3003
- Notification API: http://localhost:3004

## Docker Deployment

### Using Docker Compose

1. **Build and start all services**

```bash
docker-compose up -d
```

2. **View logs**

```bash
docker-compose logs -f
```

3. **Stop services**

```bash
docker-compose down
```

4. **Rebuild after changes**

```bash
docker-compose up -d --build
```

### Individual Service Deployment

Build individual services:

```bash
docker build -t payment-api ./backend/payment-api
docker build -t user-api ./backend/user-api
docker build -t transaction-api ./backend/transaction-api
docker build -t notification-api ./backend/notification-api
docker build -t frontend ./frontend
```

## Production Deployment

### AWS Deployment

1. **Set up RDS PostgreSQL instance**
2. **Deploy APIs to ECS or EC2**
3. **Deploy frontend to S3 + CloudFront**
4. **Configure environment variables in AWS Systems Manager**

### Heroku Deployment

Each API can be deployed separately:

```bash
cd backend/payment-api
heroku create payment-api
git push heroku main
```

### Digital Ocean Deployment

1. **Create Droplet**
2. **Install Docker and Docker Compose**
3. **Clone repository**
4. **Configure environment variables**
5. **Run docker-compose up -d**

## Environment Variables

### Backend Services

All backend services require:

```
PORT=300X
DB_HOST=localhost
DB_PORT=5432
DB_NAME=payment_platform
DB_USER=postgres
DB_PASSWORD=<secure-password>
```

Additional variables for specific services:

**payment-api**:

```
TRANSACTION_API_URL=http://localhost:3003
NOTIFICATION_API_URL=http://localhost:3004
```

**user-api**:

```
JWT_SECRET=<secure-random-string>
```

### Frontend

```
REACT_APP_API_BASE_URL=http://localhost
```

## Health Checks

All services expose a `/health` endpoint:

- http://localhost:3001/health
- http://localhost:3002/health
- http://localhost:3003/health
- http://localhost:3004/health

## Monitoring

Consider implementing:

- Application monitoring (New Relic, Datadog)
- Log aggregation (ELK Stack, Splunk)
- Error tracking (Sentry)
- Uptime monitoring (Pingdom, UptimeRobot)

## Backup Strategy

### Database Backups

Daily automated backups:

```bash
pg_dump -U postgres payment_platform > backup_$(date +%Y%m%d).sql
```

Restore from backup:

```bash
psql -U postgres payment_platform < backup_20240101.sql
```

## Security Considerations

1. **Use strong passwords** for database and JWT secrets
2. **Enable SSL/TLS** for all API endpoints
3. **Implement rate limiting** on all APIs
4. **Regular security updates** for dependencies
5. **Environment variable management** using secrets managers
6. **API authentication** with JWT tokens
7. **CORS configuration** to restrict origins

## Scaling

### Horizontal Scaling

- Run multiple instances of each API behind a load balancer
- Use connection pooling for database connections
- Implement caching with Redis

### Database Scaling

- Read replicas for read-heavy operations
- Database connection pooling
- Query optimization and indexing

## Troubleshooting

### Common Issues

**Database connection errors**

- Check database credentials
- Verify database is running
- Check network connectivity

**Port already in use**

- Change port in .env file
- Kill process using the port: `lsof -ti:3001 | xargs kill`

**Build failures**

- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Docker cache: `docker system prune -a`
