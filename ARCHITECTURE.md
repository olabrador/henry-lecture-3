# Architecture Overview

## System Architecture

The Payment Platform follows a microservices architecture with four independent backend services and a React frontend.

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│                      React Application                       │
│                    (Port 3000)                               │
└────────────┬────────────────────────────────────────────────┘
             │
             │ HTTP/REST
             │
┌────────────┴────────────────────────────────────────────────┐
│                      API Gateway / Load Balancer             │
└──────┬──────────┬──────────┬──────────┬─────────────────────┘
       │          │          │          │
       │          │          │          │
   ┌───▼───┐  ┌──▼───┐  ┌──▼────┐  ┌──▼──────┐
   │Payment│  │User  │  │Trans- │  │Notifi-  │
   │API    │  │API   │  │action │  │cation   │
   │:3001  │  │:3002 │  │API    │  │API      │
   │       │  │      │  │:3003  │  │:3004    │
   └───┬───┘  └──┬───┘  └──┬────┘  └──┬──────┘
       │         │         │           │
       └─────────┴─────────┴───────────┘
                     │
              ┌──────▼──────┐
              │  PostgreSQL │
              │   Database  │
              │   :5432     │
              └─────────────┘
```

## Service Details

### 1. Payment API (Port 3001)

**Responsibilities:**

- Process payment transactions
- Manage payment methods
- Handle payment status updates
- Integrate with transaction and notification services

**Key Endpoints:**

- `POST /api/payments` - Process new payment
- `GET /api/payments/:id` - Get payment details
- `GET /api/payments/user/:userId` - Get user payment history

**Database Tables:**

- `payments`

**Dependencies:**

- Transaction API (for creating transaction records)
- Notification API (for payment notifications)

### 2. User API (Port 3002)

**Responsibilities:**

- User registration and authentication
- User profile management
- Balance management
- JWT token generation

**Key Endpoints:**

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User authentication
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user information

**Database Tables:**

- `users`

**Security:**

- Password hashing with bcrypt
- JWT token authentication
- Session management

### 3. Transaction API (Port 3003)

**Responsibilities:**

- Record all financial transactions
- Transaction history tracking
- Transaction analytics
- Audit trail maintenance

**Key Endpoints:**

- `POST /api/transactions` - Create transaction record
- `GET /api/transactions` - List all transactions
- `GET /api/transactions/:id` - Get transaction details
- `GET /api/transactions/user/:userId` - Get user transactions

**Database Tables:**

- `transactions`

**Features:**

- Links to payment records
- Support for different transaction types
- Timestamp tracking

### 4. Notification API (Port 3004)

**Responsibilities:**

- Create and send notifications
- Manage notification delivery
- Track read/unread status
- Notification preferences

**Key Endpoints:**

- `POST /api/notifications` - Create notification
- `GET /api/notifications/user/:userId` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

**Database Tables:**

- `notifications`

**Features:**

- Multiple notification types (payment, system, security, info)
- Read/unread tracking
- Metadata storage for additional context

## Frontend Architecture

### React Application Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── PaymentForm.js
│   │   ├── Transactions.js
│   │   ├── Notifications.js
│   │   └── Navigation.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

**State Management:**

- React hooks (useState, useEffect)
- Local storage for authentication

**Routing:**

- React Router v6
- Protected routes
- Authentication guards

**API Integration:**

- Axios for HTTP requests
- Centralized API service
- Error handling

## Database Schema

### Users Table

```sql
users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  balance DECIMAL(12, 2),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### Payments Table

```sql
payments (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  amount DECIMAL(12, 2),
  currency VARCHAR(3),
  payment_method VARCHAR(50),
  status VARCHAR(20),
  description TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### Transactions Table

```sql
transactions (
  id UUID PRIMARY KEY,
  payment_id UUID REFERENCES payments(id),
  user_id UUID REFERENCES users(id),
  amount DECIMAL(12, 2),
  currency VARCHAR(3),
  type VARCHAR(50),
  status VARCHAR(20),
  created_at TIMESTAMP
)
```

### Notifications Table

```sql
notifications (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  type VARCHAR(50),
  message TEXT,
  metadata JSONB,
  is_read BOOLEAN,
  read_at TIMESTAMP,
  created_at TIMESTAMP
)
```

## Data Flow

### Payment Processing Flow

1. User initiates payment from frontend
2. Frontend sends request to Payment API
3. Payment API validates request
4. Payment API creates payment record in database
5. Payment API calls Transaction API to create transaction record
6. Payment API calls Notification API to send notification
7. Payment API returns response to frontend
8. Frontend updates UI with payment status

```
Frontend → Payment API → Database
              ↓
         Transaction API → Database
              ↓
        Notification API → Database
```

### Authentication Flow

1. User enters credentials in frontend
2. Frontend sends to User API `/login` endpoint
3. User API validates credentials
4. User API generates JWT token
5. Frontend stores token in localStorage
6. Frontend includes token in subsequent requests
7. APIs validate token for protected endpoints

## Security Architecture

### Authentication

- JWT-based authentication
- Password hashing with bcrypt (10 rounds)
- Token expiration (24 hours)

### Data Protection

- HTTPS/TLS encryption in production
- Environment variables for sensitive data
- Database connection pooling
- SQL injection prevention with parameterized queries

### API Security

- CORS configuration
- Request validation
- Error handling without sensitive data exposure
- Rate limiting (recommended for production)

## Scalability Considerations

### Horizontal Scaling

- Each service can scale independently
- Stateless API design
- Load balancer distribution

### Database Optimization

- Indexes on frequently queried columns
- Connection pooling
- Read replicas for read-heavy operations

### Caching Strategy (Future)

- Redis for session storage
- Cache frequently accessed data
- TTL-based cache invalidation

## Monitoring and Logging

### Health Checks

- Each service exposes `/health` endpoint
- Database connectivity verification
- Service availability monitoring

### Logging

- Console logging for development
- Structured logging recommended for production
- Error tracking and alerting

### Metrics

- API response times
- Database query performance
- Error rates
- Transaction volumes

## Technology Stack

**Backend:**

- Node.js 18+
- Express.js 4.x
- PostgreSQL 15+
- pg (PostgreSQL client)
- JWT for authentication
- bcryptjs for password hashing

**Frontend:**

- React 18.x
- React Router 6.x
- Axios for API calls
- CSS3 for styling

**DevOps:**

- Docker & Docker Compose
- GitHub Actions for CI/CD
- Jest for testing

## Design Patterns

### Backend Patterns

- **MVC Architecture**: Models, Controllers, Services separation
- **Repository Pattern**: Database access abstraction
- **Middleware Pattern**: Request processing pipeline
- **Service Layer**: Business logic encapsulation

### Frontend Patterns

- **Component-Based Architecture**: Reusable UI components
- **Container/Presentation Pattern**: Smart vs. dumb components
- **Custom Hooks**: Reusable stateful logic
- **Centralized API Service**: Single source for API calls

## Future Enhancements

1. **API Gateway**: Centralized routing and authentication
2. **Message Queue**: Asynchronous processing with RabbitMQ/Kafka
3. **Caching Layer**: Redis for performance optimization
4. **Service Mesh**: Istio for service-to-service communication
5. **Observability**: ELK stack or Prometheus + Grafana
6. **Rate Limiting**: Prevent abuse and ensure fair usage
7. **WebSockets**: Real-time notifications
8. **GraphQL**: Flexible data querying
