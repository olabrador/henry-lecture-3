.PHONY: help install dev build test clean docker-up docker-down docker-rebuild db-setup

help:
	@echo "Payment Platform - Available Commands"
	@echo ""
	@echo "  make install        - Install all dependencies"
	@echo "  make dev            - Start all services in development mode"
	@echo "  make build          - Build all services"
	@echo "  make test           - Run all tests"
	@echo "  make clean          - Clean all build artifacts"
	@echo "  make docker-up      - Start services with Docker Compose"
	@echo "  make docker-down    - Stop Docker services"
	@echo "  make docker-rebuild - Rebuild and restart Docker services"
	@echo "  make db-setup       - Initialize database with schema and seed data"
	@echo ""

install:
	@echo "Installing dependencies..."
	npm install
	cd backend/payment-api && npm install
	cd backend/user-api && npm install
	cd backend/transaction-api && npm install
	cd backend/notification-api && npm install
	cd frontend && npm install
	@echo "✓ Dependencies installed"

dev:
	@echo "Starting all services..."
	npm run start:all

build:
	@echo "Building all services..."
	cd backend/payment-api && npm run build --if-present
	cd backend/user-api && npm run build --if-present
	cd backend/transaction-api && npm run build --if-present
	cd backend/notification-api && npm run build --if-present
	cd frontend && npm run build
	@echo "✓ Build complete"

test:
	@echo "Running tests..."
	cd backend/payment-api && npm test
	cd backend/user-api && npm test
	cd backend/transaction-api && npm test
	cd backend/notification-api && npm test
	cd frontend && npm test -- --watchAll=false
	@echo "✓ Tests complete"

clean:
	@echo "Cleaning build artifacts..."
	rm -rf backend/*/node_modules
	rm -rf backend/*/dist
	rm -rf backend/*/coverage
	rm -rf frontend/node_modules
	rm -rf frontend/build
	rm -rf frontend/coverage
	rm -rf node_modules
	@echo "✓ Clean complete"

docker-up:
	@echo "Starting Docker services..."
	docker-compose up -d
	@echo "✓ Docker services started"

docker-down:
	@echo "Stopping Docker services..."
	docker-compose down
	@echo "✓ Docker services stopped"

docker-rebuild:
	@echo "Rebuilding Docker services..."
	docker-compose down
	docker-compose build --no-cache
	docker-compose up -d
	@echo "✓ Docker services rebuilt and started"

db-setup:
	@echo "Setting up database..."
	psql -U postgres -f database/schema.sql
	psql -U postgres -f database/seed.sql
	@echo "✓ Database setup complete"

