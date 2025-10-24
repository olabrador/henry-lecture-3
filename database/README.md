# Database Setup

This directory contains SQL scripts for setting up the PostgreSQL database.

## Files

- `schema.sql` - Database schema definition
- `seed.sql` - Test data for development

## Setup Instructions

### 1. Install PostgreSQL

Make sure PostgreSQL 15+ is installed on your system.

### 2. Create and Initialize Database

```bash
# Create the database and schema
psql -U postgres -f schema.sql

# Load test data
psql -U postgres -f seed.sql
```

### Alternative: Run both scripts at once

```bash
psql -U postgres -f schema.sql -f seed.sql
```

## Database Schema

### Tables

#### users

- User accounts with authentication information
- Stores balance and profile information

#### payments

- Payment transactions
- Links to users table
- Tracks payment status and methods

#### transactions

- Transaction history
- Links to both payments and users
- Provides audit trail

#### notifications

- User notifications
- Links to users table
- Tracks read/unread status

## Test Users

The seed data creates 5 test users. All users have the password: `password123`

1. john.doe@example.com
2. jane.smith@example.com
3. mike.johnson@example.com
4. sarah.williams@example.com
5. david.brown@example.com

## Connection Settings

Default connection parameters:

- Host: localhost
- Port: 5432
- Database: payment_platform
- User: postgres
- Password: postgres (change in production)

Update these in each API's `.env` file.
