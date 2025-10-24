# Payment Platform

A comprehensive payment processing platform built with microservices architecture, featuring real-time transaction processing, user management, and notification services.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-18%2B-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![PostgreSQL](https://img.shields.io/badge/postgresql-15%2B-336791.svg)

## 🚀 Features

- **Payment Processing**: Secure payment handling with multiple payment methods
- **User Management**: Complete authentication and profile management system
- **Transaction Tracking**: Comprehensive transaction history and audit trails
- **Real-time Notifications**: Instant notifications for payment events
- **Modern UI**: Beautiful, responsive React interface with gradient design
- **Microservices Architecture**: Scalable and maintainable service-oriented design
- **Docker Support**: Easy deployment with Docker and Docker Compose
- **CI/CD Pipeline**: Automated builds and deployments with GitHub Actions

## 📋 Architecture

The platform consists of four main microservices:

- **payment-api** (Port 3001): Handles payment processing and payment methods
- **user-api** (Port 3002): Manages user accounts and authentication
- **transaction-api** (Port 3003): Tracks all financial transactions
- **notification-api** (Port 3004): Sends notifications to users

For detailed architecture information, see [ARCHITECTURE.md](ARCHITECTURE.md)

## 🛠 Tech Stack

**Backend:**

- Node.js 18+ with Express.js
- PostgreSQL 15+
- JWT Authentication
- bcrypt for password hashing

**Frontend:**

- React 18
- React Router 6
- Axios for API calls
- Modern CSS with gradients

**DevOps:**

- Docker & Docker Compose
- GitHub Actions
- Jest for testing

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- npm or yarn
- Docker (optional)

### Quick Start with Docker

```bash
# Clone the repository
git clone <repository-url>
cd payment-platform

# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f
```

Access the application at:

- Frontend: http://localhost:3000
- Payment API: http://localhost:3001
- User API: http://localhost:3002
- Transaction API: http://localhost:3003
- Notification API: http://localhost:3004

### Manual Installation

1. **Install dependencies**

```bash
make install
# or
npm run install:all
```

2. **Set up environment variables**

Create `.env` files in each service directory based on the examples below:

**Backend services** (payment-api, user-api, transaction-api, notification-api):

```env
PORT=300X
DB_HOST=localhost
DB_PORT=5432
DB_NAME=payment_platform
DB_USER=postgres
DB_PASSWORD=postgres
```

**payment-api** additional variables:

```env
TRANSACTION_API_URL=http://localhost:3003
NOTIFICATION_API_URL=http://localhost:3004
```

**user-api** additional variables:

```env
JWT_SECRET=your-secret-key-change-in-production
```

**Frontend**:

```env
REACT_APP_API_BASE_URL=http://localhost
```

3. **Set up the database**

```bash
make db-setup
# or
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

4. **Start the services**

```bash
make dev
# or
npm run start:all
```

### Test Users

The seed data includes test users (password: `password123`):

- john.doe@example.com
- jane.smith@example.com
- mike.johnson@example.com
- sarah.williams@example.com
- david.brown@example.com

## 🧪 Testing

```bash
# Run all tests
make test

# Run tests for specific service
cd backend/payment-api && npm test

# Run with coverage
npm test -- --coverage
```

Current test coverage: ~35%

## 📚 Documentation

- [Architecture Overview](ARCHITECTURE.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Database Documentation](database/README.md)
- [Changelog](CHANGELOG.md)

## 🔌 API Documentation

### Payment API (http://localhost:3001)

| Method | Endpoint                     | Description                |
| ------ | ---------------------------- | -------------------------- |
| POST   | `/api/payments`              | Process a payment          |
| GET    | `/api/payments/:id`          | Get payment details        |
| GET    | `/api/payments/user/:userId` | Get user's payment history |
| GET    | `/health`                    | Health check               |

### User API (http://localhost:3002)

| Method | Endpoint              | Description             |
| ------ | --------------------- | ----------------------- |
| POST   | `/api/users/register` | Register new user       |
| POST   | `/api/users/login`    | User login              |
| GET    | `/api/users/:id`      | Get user details        |
| PUT    | `/api/users/:id`      | Update user information |
| GET    | `/api/users`          | Get all users           |
| GET    | `/health`             | Health check            |

### Transaction API (http://localhost:3003)

| Method | Endpoint                         | Description             |
| ------ | -------------------------------- | ----------------------- |
| POST   | `/api/transactions`              | Create transaction      |
| GET    | `/api/transactions`              | List all transactions   |
| GET    | `/api/transactions/:id`          | Get transaction details |
| GET    | `/api/transactions/user/:userId` | Get user transactions   |
| GET    | `/health`                        | Health check            |

### Notification API (http://localhost:3004)

| Method | Endpoint                          | Description               |
| ------ | --------------------------------- | ------------------------- |
| POST   | `/api/notifications`              | Send notification         |
| GET    | `/api/notifications/user/:userId` | Get user notifications    |
| PUT    | `/api/notifications/:id/read`     | Mark notification as read |
| DELETE | `/api/notifications/:id`          | Delete notification       |
| GET    | `/health`                         | Health check              |

## 📁 Project Structure

```
payment-platform/
├── backend/
│   ├── payment-api/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── config/
│   │   │   └── tests/
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── user-api/
│   ├── transaction-api/
│   └── notification-api/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── Dockerfile
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── README.md
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── docker-compose.yml
├── Makefile
├── README.md
├── ARCHITECTURE.md
├── DEPLOYMENT.md
├── CONTRIBUTING.md
└── CHANGELOG.md
```

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📝 Available Commands

```bash
make help           # Show available commands
make install        # Install all dependencies
make dev            # Start all services in development mode
make build          # Build all services
make test           # Run all tests
make clean          # Clean all build artifacts
make docker-up      # Start services with Docker Compose
make docker-down    # Stop Docker services
make docker-rebuild # Rebuild and restart Docker services
make db-setup       # Initialize database
```

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Environment variable management
- CORS configuration
- Input validation
- SQL injection prevention

For production deployment, ensure:

- Use strong JWT secrets
- Enable HTTPS/TLS
- Configure proper CORS origins
- Implement rate limiting
- Regular security audits

## 📈 Monitoring

Health check endpoints are available for all services at `/health`:

- http://localhost:3001/health
- http://localhost:3002/health
- http://localhost:3003/health
- http://localhost:3004/health

## 🐛 Troubleshooting

**Database connection errors:**

- Verify PostgreSQL is running
- Check credentials in .env files
- Ensure database exists

**Port already in use:**

- Change port in .env file
- Kill process: `lsof -ti:3001 | xargs kill`

**Build failures:**

- Clear dependencies: `make clean && make install`
- Clear Docker cache: `docker system prune -a`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

Payment Platform Team

## 🙏 Acknowledgments

- Express.js for the backend framework
- React for the frontend framework
- PostgreSQL for the database
- All open-source contributors

---

**Note:** This is a development version. For production deployment, follow the guidelines in [DEPLOYMENT.md](DEPLOYMENT.md)
