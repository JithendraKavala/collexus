#!/bin/bash

# Collexus Project Runner Script
# This script starts both backend and frontend services

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project directories
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$PROJECT_ROOT/backend"
FRONTEND_DIR="$PROJECT_ROOT/frontend"

# Ports
BACKEND_PORT=8080
FRONTEND_PORT=3000

# Log files
BACKEND_LOG="$PROJECT_ROOT/backend.log"
FRONTEND_LOG="$PROJECT_ROOT/frontend.log"

# PID files
BACKEND_PID="$PROJECT_ROOT/backend.pid"
FRONTEND_PID="$PROJECT_ROOT/frontend.pid"

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Function to wait for service to be ready
wait_for_service() {
    local port=$1
    local service_name=$2
    local max_attempts=30
    local attempt=1
    
    print_status "Waiting for $service_name to be ready on port $port..."
    
    while [ $attempt -le $max_attempts ]; do
        if check_port $port; then
            print_success "$service_name is ready on port $port!"
            return 0
        fi
        
        echo -n "."
        sleep 2
        attempt=$((attempt + 1))
    done
    
    print_error "$service_name failed to start on port $port after $max_attempts attempts"
    return 1
}

# Function to check dependencies
check_dependencies() {
    print_status "Checking dependencies..."
    
    # Check Java
    if ! command -v java &> /dev/null; then
        print_error "Java is not installed or not in PATH"
        exit 1
    fi
    
    # Check Maven
    if ! command -v mvn &> /dev/null; then
        print_error "Maven is not installed or not in PATH"
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed or not in PATH"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed or not in PATH"
        exit 1
    fi
    
    # Check PostgreSQL
    if ! command -v psql &> /dev/null; then
        print_warning "PostgreSQL client not found. Make sure PostgreSQL is running."
    fi
    
    print_success "All dependencies are available"
}

# Function to check if PostgreSQL is running
check_postgresql() {
    print_status "Checking PostgreSQL status..."
    
    if sudo systemctl is-active --quiet postgresql; then
        print_success "PostgreSQL is running"
    else
        print_warning "PostgreSQL is not running. Attempting to start..."
        if sudo systemctl start postgresql; then
            print_success "PostgreSQL started successfully"
        else
            print_error "Failed to start PostgreSQL. Please start it manually."
            exit 1
        fi
    fi
}

# Function to create database if it doesn't exist
setup_database() {
    print_status "Setting up database..."
    
    # Check if database exists
    if sudo -u postgres psql -lqt | cut -d \| -f 1 | grep -qw collexus; then
        print_success "Database 'collexus' already exists"
    else
        print_status "Creating database 'collexus'..."
        if sudo -u postgres createdb collexus; then
            print_success "Database 'collexus' created successfully"
        else
            print_error "Failed to create database 'collexus'"
            exit 1
        fi
    fi
}

# Function to stop existing services
stop_services() {
    print_status "Stopping existing services..."
    
    # Stop backend
    if [ -f "$BACKEND_PID" ]; then
        local backend_pid=$(cat "$BACKEND_PID")
        if kill -0 "$backend_pid" 2>/dev/null; then
            print_status "Stopping backend (PID: $backend_pid)..."
            kill "$backend_pid" 2>/dev/null || true
        fi
        rm -f "$BACKEND_PID"
    fi
    
    # Stop frontend
    if [ -f "$FRONTEND_PID" ]; then
        local frontend_pid=$(cat "$FRONTEND_PID")
        if kill -0 "$frontend_pid" 2>/dev/null; then
            print_status "Stopping frontend (PID: $frontend_pid)..."
            kill "$frontend_pid" 2>/dev/null || true
        fi
        rm -f "$FRONTEND_PID"
    fi
    
    # Kill any remaining processes on our ports
    if check_port $BACKEND_PORT; then
        local backend_pid=$(lsof -ti:$BACKEND_PORT)
        if [ ! -z "$backend_pid" ]; then
            print_status "Killing process on port $BACKEND_PORT (PID: $backend_pid)..."
            kill -9 "$backend_pid" 2>/dev/null || true
        fi
    fi
    
    if check_port $FRONTEND_PORT; then
        local frontend_pid=$(lsof -ti:$FRONTEND_PORT)
        if [ ! -z "$frontend_pid" ]; then
            print_status "Killing process on port $FRONTEND_PORT (PID: $frontend_pid)..."
            kill -9 "$frontend_pid" 2>/dev/null || true
        fi
    fi
    
    print_success "All services stopped"
}

# Function to start backend
start_backend() {
    print_status "Starting backend service..."
    
    cd "$BACKEND_DIR"
    
    # Compile backend
    print_status "Compiling backend..."
    if mvn clean compile -q; then
        print_success "Backend compiled successfully"
    else
        print_error "Backend compilation failed"
        exit 1
    fi
    
    # Start backend in background
    print_status "Starting Spring Boot application..."
    nohup mvn spring-boot:run > "$BACKEND_LOG" 2>&1 &
    local backend_pid=$!
    echo $backend_pid > "$BACKEND_PID"
    
    print_status "Backend started with PID: $backend_pid"
    
    # Wait for backend to be ready
    if wait_for_service $BACKEND_PORT "Backend"; then
        print_success "Backend is running on http://localhost:$BACKEND_PORT"
    else
        print_error "Backend failed to start"
        exit 1
    fi
}

# Function to start frontend
start_frontend() {
    print_status "Starting frontend service..."
    
    cd "$FRONTEND_DIR"
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        print_status "Installing frontend dependencies..."
        if npm install --silent; then
            print_success "Frontend dependencies installed"
        else
            print_error "Failed to install frontend dependencies"
            exit 1
        fi
    fi
    
    # Start frontend in background
    print_status "Starting Next.js development server..."
    nohup npm run dev > "$FRONTEND_LOG" 2>&1 &
    local frontend_pid=$!
    echo $frontend_pid > "$FRONTEND_PID"
    
    print_status "Frontend started with PID: $frontend_pid"
    
    # Wait for frontend to be ready
    if wait_for_service $FRONTEND_PORT "Frontend"; then
        print_success "Frontend is running on http://localhost:$FRONTEND_PORT"
    else
        print_error "Frontend failed to start"
        exit 1
    fi
}

# Function to show status
show_status() {
    echo -e "\n${BLUE}=== COLLEXUS PROJECT STATUS ===${NC}"
    
    # Backend status
    if [ -f "$BACKEND_PID" ] && kill -0 $(cat "$BACKEND_PID") 2>/dev/null; then
        local backend_pid=$(cat "$BACKEND_PID")
        echo -e "${GREEN}✅ Backend${NC}: Running (PID: $backend_pid) on http://localhost:$BACKEND_PORT"
    else
        echo -e "${RED}❌ Backend${NC}: Not running"
    fi
    
    # Frontend status
    if [ -f "$FRONTEND_PID" ] && kill -0 $(cat "$FRONTEND_PID") 2>/dev/null; then
        local frontend_pid=$(cat "$FRONTEND_PID")
        echo -e "${GREEN}✅ Frontend${NC}: Running (PID: $frontend_pid) on http://localhost:$FRONTEND_PORT"
    else
        echo -e "${RED}❌ Frontend${NC}: Not running"
    fi
    
    # Port status
    echo -e "\n${BLUE}Port Status:${NC}"
    if check_port $BACKEND_PORT; then
        echo -e "${GREEN}✅ Port $BACKEND_PORT${NC}: Backend API"
    else
        echo -e "${RED}❌ Port $BACKEND_PORT${NC}: Not in use"
    fi
    
    if check_port $FRONTEND_PORT; then
        echo -e "${GREEN}✅ Port $FRONTEND_PORT${NC}: Frontend App"
    else
        echo -e "${RED}❌ Port $FRONTEND_PORT${NC}: Not in use"
    fi
    
    echo ""
}

# Function to show logs
show_logs() {
    local service=$1
    
    case $service in
        "backend"|"b")
            if [ -f "$BACKEND_LOG" ]; then
                echo -e "${BLUE}=== BACKEND LOGS ===${NC}"
                tail -f "$BACKEND_LOG"
            else
                print_error "Backend log file not found"
            fi
            ;;
        "frontend"|"f")
            if [ -f "$FRONTEND_LOG" ]; then
                echo -e "${BLUE}=== FRONTEND LOGS ===${NC}"
                tail -f "$FRONTEND_LOG"
            else
                print_error "Frontend log file not found"
            fi
            ;;
        *)
            print_error "Usage: $0 logs [backend|frontend]"
            exit 1
            ;;
    esac
}

# Function to cleanup on exit
cleanup() {
    print_status "Cleaning up..."
    stop_services
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Main function
main() {
    local command=${1:-"start"}
    
    case $command in
        "start")
            echo -e "${BLUE}🚀 Starting Collexus Project...${NC}\n"
            
            check_dependencies
            check_postgresql
            setup_database
            stop_services
            start_backend
            start_frontend
            
            echo -e "\n${GREEN}🎉 Collexus Project is now running!${NC}"
            echo -e "${BLUE}Frontend:${NC} http://localhost:$FRONTEND_PORT"
            echo -e "${BLUE}Backend API:${NC} http://localhost:$BACKEND_PORT"
            echo -e "${BLUE}Admin Login:${NC} admin@demo.edu / Admin@123"
            echo -e "\n${YELLOW}Use '${NC}$0 stop${YELLOW}' to stop all services${NC}"
            echo -e "${YELLOW}Use '${NC}$0 status${YELLOW}' to check service status${NC}"
            echo -e "${YELLOW}Use '${NC}$0 logs [backend|frontend]${YELLOW}' to view logs${NC}"
            ;;
        
        "stop")
            echo -e "${YELLOW}🛑 Stopping Collexus Project...${NC}\n"
            stop_services
            print_success "All services stopped"
            ;;
        
        "restart")
            echo -e "${BLUE}🔄 Restarting Collexus Project...${NC}\n"
            $0 stop
            sleep 2
            $0 start
            ;;
        
        "status")
            show_status
            ;;
        
        "logs")
            show_logs $2
            ;;
        
        "clean")
            echo -e "${YELLOW}🧹 Cleaning up project...${NC}\n"
            stop_services
            rm -f "$BACKEND_LOG" "$FRONTEND_LOG" "$BACKEND_PID" "$FRONTEND_PID"
            print_success "Cleanup completed"
            ;;
        
        "help"|"-h"|"--help")
            echo -e "${BLUE}Collexus Project Runner Script${NC}"
            echo -e "\n${BLUE}Usage:${NC} $0 [command]"
            echo -e "\n${BLUE}Commands:${NC}"
            echo -e "  start     Start all services (default)"
            echo -e "  stop      Stop all services"
            echo -e "  restart   Restart all services"
            echo -e "  status    Show service status"
            echo -e "  logs      Show service logs (backend|frontend)"
            echo -e "  clean     Clean up log and PID files"
            echo -e "  help      Show this help message"
            echo -e "\n${BLUE}Examples:${NC}"
            echo -e "  $0              # Start all services"
            echo -e "  $0 stop         # Stop all services"
            echo -e "  $0 logs backend # Show backend logs"
            echo -e "  $0 status       # Show service status"
            ;;
        
        *)
            print_error "Unknown command: $command"
            echo -e "Use '${YELLOW}$0 help${NC}' for usage information"
            exit 1
            ;;
    esac
}

# Run main function with all arguments
main "$@"


