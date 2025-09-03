# Collexus Project Makefile
# Alternative project management using make commands

.PHONY: help start stop restart status logs clean install build test

# Default target
.DEFAULT_GOAL := help

# Colors for output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[1;33m
BLUE := \033[0;34m
NC := \033[0m # No Color

# Project configuration
PROJECT_NAME := Collexus
BACKEND_DIR := backend
FRONTEND_DIR := frontend
BACKEND_PORT := 8080
FRONTEND_PORT := 3000

# Help target
help: ## Show this help message
	@echo -e "$(BLUE)$(PROJECT_NAME) Project Management$(NC)"
	@echo ""
	@echo "Available commands:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(NC) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""
	@echo "Examples:"
	@echo "  make start          # Start all services"
	@echo "  make stop           # Stop all services"
	@echo "  make logs backend   # Show backend logs"
	@echo "  make status         # Check service status"

# Development commands
start: ## Start all services (backend + frontend)
	@echo -e "$(BLUE)🚀 Starting $(PROJECT_NAME) Project...$(NC)"
	@./run-project.sh start

stop: ## Stop all services
	@echo -e "$(YELLOW)🛑 Stopping $(PROJECT_NAME) Project...$(NC)"
	@./run-project.sh stop

restart: ## Restart all services
	@echo -e "$(BLUE)🔄 Restarting $(PROJECT_NAME) Project...$(NC)"
	@./run-project.sh restart

status: ## Show service status
	@./run-project.sh status

logs: ## Show service logs (backend|frontend)
	@if [ -z "$(SERVICE)" ]; then \
		echo -e "$(RED)Error: Please specify SERVICE=backend or SERVICE=frontend$(NC)"; \
		echo "Usage: make logs SERVICE=backend"; \
		exit 1; \
	fi
	@./run-project.sh logs $(SERVICE)

# Installation and setup
install: ## Install all dependencies
	@echo -e "$(BLUE)📦 Installing dependencies...$(NC)"
	@echo "Installing backend dependencies..."
	@cd $(BACKEND_DIR) && mvn dependency:resolve
	@echo "Installing frontend dependencies..."
	@cd $(FRONTEND_DIR) && npm install
	@echo -e "$(GREEN)✅ All dependencies installed$(NC)"

install-backend: ## Install backend dependencies
	@echo -e "$(BLUE)📦 Installing backend dependencies...$(NC)"
	@cd $(BACKEND_DIR) && mvn dependency:resolve
	@echo -e "$(GREEN)✅ Backend dependencies installed$(NC)"

install-frontend: ## Install frontend dependencies
	@echo -e "$(BLUE)📦 Installing frontend dependencies...$(NC)"
	@cd $(FRONTEND_DIR) && npm install
	@echo -e "$(GREEN)✅ Frontend dependencies installed$(NC)"

# Build commands
build: ## Build all components
	@echo -e "$(BLUE)🔨 Building $(PROJECT_NAME) Project...$(NC)"
	@echo "Building backend..."
	@cd $(BACKEND_DIR) && mvn clean compile
	@echo "Building frontend..."
	@cd $(FRONTEND_DIR) && npm run build
	@echo -e "$(GREEN)✅ All components built successfully$(NC)"

build-backend: ## Build backend only
	@echo -e "$(BLUE)🔨 Building backend...$(NC)"
	@cd $(BACKEND_DIR) && mvn clean compile
	@echo -e "$(GREEN)✅ Backend built successfully$(NC)"

build-frontend: ## Build frontend only
	@echo -e "$(BLUE)🔨 Building frontend...$(NC)"
	@cd $(FRONTEND_DIR) && npm run build
	@echo -e "$(GREEN)✅ Frontend built successfully$(NC)"

# Testing commands
test: ## Run all tests
	@echo -e "$(BLUE)🧪 Running tests...$(NC)"
	@echo "Running backend tests..."
	@cd $(BACKEND_DIR) && mvn test
	@echo "Running frontend tests..."
	@cd $(FRONTEND_DIR) && npm test
	@echo -e "$(GREEN)✅ All tests completed$(NC)"

test-backend: ## Run backend tests only
	@echo -e "$(BLUE)🧪 Running backend tests...$(NC)"
	@cd $(BACKEND_DIR) && mvn test
	@echo -e "$(GREEN)✅ Backend tests completed$(NC)"

test-frontend: ## Run frontend tests only
	@echo -e "$(BLUE)🧪 Running frontend tests...$(NC)"
	@cd $(FRONTEND_DIR) && npm test
	@echo -e "$(GREEN)✅ Frontend tests completed$(NC)"

# Database commands
db-setup: ## Setup database and run migrations
	@echo -e "$(BLUE)🗄️ Setting up database...$(NC)"
	@sudo -u postgres createdb collexus 2>/dev/null || echo "Database 'collexus' already exists"
	@echo -e "$(GREEN)✅ Database setup completed$(NC)"

db-reset: ## Reset database (drop and recreate)
	@echo -e "$(YELLOW)⚠️ Resetting database...$(NC)"
	@sudo -u postgres dropdb collexus 2>/dev/null || echo "Database 'collexus' doesn't exist"
	@sudo -u postgres createdb collexus
	@echo -e "$(GREEN)✅ Database reset completed$(NC)"

# Utility commands
clean: ## Clean up project files
	@echo -e "$(YELLOW)🧹 Cleaning up project...$(NC)"
	@./run-project.sh clean
	@echo "Cleaning backend..."
	@cd $(BACKEND_DIR) && mvn clean
	@echo "Cleaning frontend..."
	@cd $(FRONTEND_DIR) && rm -rf .next out
	@echo -e "$(GREEN)✅ Cleanup completed$(NC)"

logs-backend: ## Show backend logs
	@./run-project.sh logs backend

logs-frontend: ## Show frontend logs
	@./run-project.sh logs frontend

# Development workflow
dev: ## Start development environment (start + logs)
	@echo -e "$(BLUE)🛠️ Starting development environment...$(NC)"
	@make start
	@echo -e "$(YELLOW)Press Ctrl+C to stop all services$(NC)"
	@echo -e "$(BLUE)Showing logs for all services...$(NC)"
	@./run-project.sh logs backend &
	@./run-project.sh logs frontend &
	@wait

# Production commands
prod-build: ## Build for production
	@echo -e "$(BLUE)🚀 Building for production...$(NC)"
	@make build-backend
	@make build-frontend
	@echo -e "$(GREEN)✅ Production build completed$(NC)"

prod-start: ## Start production services
	@echo -e "$(BLUE)🚀 Starting production services...$(NC)"
	@cd $(BACKEND_DIR) && mvn spring-boot:run -Dspring.profiles.active=prod &
	@cd $(FRONTEND_DIR) && npm start &
	@echo -e "$(GREEN)✅ Production services started$(NC)"

# Monitoring commands
health: ## Check service health
	@echo -e "$(BLUE)🏥 Checking service health...$(NC)"
	@echo "Backend health:"
	@curl -s http://localhost:$(BACKEND_PORT)/actuator/health | jq . 2>/dev/null || echo "Backend not responding"
	@echo "Frontend health:"
	@curl -s http://localhost:$(FRONTEND_PORT) | head -1 2>/dev/null || echo "Frontend not responding"

ports: ## Check port usage
	@echo -e "$(BLUE)🔌 Checking port usage...$(NC)"
	@echo "Port $(BACKEND_PORT) (Backend):"
	@lsof -i :$(BACKEND_PORT) 2>/dev/null || echo "Not in use"
	@echo "Port $(FRONTEND_PORT) (Frontend):"
	@lsof -i :$(FRONTEND_PORT) 2>/dev/null || echo "Not in use"

# Quick start for new developers
setup: ## Complete project setup for new developers
	@echo -e "$(BLUE)🆕 Setting up $(PROJECT_NAME) for new developers...$(NC)"
	@make install
	@make db-setup
	@make build
	@echo -e "$(GREEN)✅ Setup completed! Run 'make start' to begin$(NC)"

# Show project info
info: ## Show project information
	@echo -e "$(BLUE)📋 $(PROJECT_NAME) Project Information$(NC)"
	@echo "Project: $(PROJECT_NAME)"
	@echo "Backend: Spring Boot + PostgreSQL"
	@echo "Frontend: Next.js + React"
	@echo "Backend Port: $(BACKEND_PORT)"
	@echo "Frontend Port: $(FRONTEND_PORT)"
	@echo "Admin Login: admin@demo.edu / Admin@123"
	@echo ""
	@echo "Quick Start:"
	@echo "  make start    # Start all services"
	@echo "  make status   # Check service status"
	@echo "  make logs     # View service logs"
	@echo "  make stop     # Stop all services"


