# 🚀 Collexus Project Management Scripts

This document explains how to use the various scripts to manage and run the Collexus project.

## 📋 Available Scripts

### 1. **Shell Script** (`run-project.sh`) - **Recommended**

- **Most comprehensive** and feature-rich
- **Cross-platform** compatibility
- **Advanced error handling** and dependency checking
- **Automatic service management**

### 2. **Makefile** (`Makefile`)

- **Familiar syntax** for developers
- **Quick commands** for common tasks
- **Integration** with development workflows

### 3. **Python Script** (`run_project.py`)

- **Python-based** alternative
- **Cross-platform** compatibility
- **Easy to modify** and extend

## 🎯 Quick Start

### **Option 1: Shell Script (Recommended)**

```bash
# Start all services
./run-project.sh

# Or explicitly
./run-project.sh start

# Stop all services
./run-project.sh stop

# Check status
./run-project.sh status

# View logs
./run-project.sh logs backend
./run-project.sh logs frontend
```

### **Option 2: Makefile**

```bash
# Start all services
make start

# Stop all services
make stop

# Check status
make status

# View logs
make logs SERVICE=backend
make logs SERVICE=frontend
```

### **Option 3: Python Script**

```bash
# Start all services
python run_project.py

# Or explicitly
python run_project.py start

# Stop all services
python run_project.py stop

# Check status
python run_project.py status

# View logs
python run_project.py logs backend
python run_project.py logs frontend
```

## 🔧 Shell Script Commands

### **Basic Commands**

```bash
./run-project.sh start      # Start all services
./run-project.sh stop       # Stop all services
./run-project.sh restart    # Restart all services
./run-project.sh status     # Show service status
./run-project.sh clean      # Clean up log and PID files
./run-project.sh help       # Show help message
```

### **Log Commands**

```bash
./run-project.sh logs backend   # Show backend logs
./run-project.sh logs frontend  # Show frontend logs
```

### **Examples**

```bash
# Start the project
./run-project.sh

# Check if everything is running
./run-project.sh status

# View backend logs in real-time
./run-project.sh logs backend

# Stop all services
./run-project.sh stop

# Restart everything
./run-project.sh restart
```

## 🛠️ Makefile Commands

### **Service Management**

```bash
make start          # Start all services
make stop           # Stop all services
make restart        # Restart all services
make status         # Show service status
make dev            # Start development environment with logs
```

### **Installation & Setup**

```bash
make install        # Install all dependencies
make install-backend    # Install backend dependencies only
make install-frontend   # Install frontend dependencies only
make setup          # Complete setup for new developers
```

### **Build Commands**

```bash
make build          # Build all components
make build-backend  # Build backend only
make build-frontend # Build frontend only
```

### **Testing**

```bash
make test           # Run all tests
make test-backend   # Run backend tests only
make test-frontend  # Run frontend tests only
```

### **Database Management**

```bash
make db-setup       # Setup database
make db-reset       # Reset database (drop and recreate)
```

### **Utility Commands**

```bash
make clean          # Clean up project files
make health         # Check service health
make ports          # Check port usage
make info           # Show project information
make help           # Show help message
```

## 🐍 Python Script Commands

### **Basic Commands**

```bash
python run_project.py start      # Start all services
python run_project.py stop       # Stop all services
python run_project.py restart    # Restart all services
python run_project.py status     # Show service status
python run_project.py help       # Show help message
```

### **Log Commands**

```bash
python run_project.py logs backend   # Show backend logs
python run_project.py logs frontend  # Show frontend logs
```

## 📊 Service Status

All scripts provide comprehensive status information:

- **Backend Status**: Running/Stopped with PID and port
- **Frontend Status**: Running/Stopped with PID and port
- **Port Usage**: Which ports are in use
- **Health Checks**: Service responsiveness

## 🔍 Monitoring & Debugging

### **View Logs**

```bash
# Shell script
./run-project.sh logs backend
./run-project.sh logs frontend

# Makefile
make logs SERVICE=backend
make logs SERVICE=frontend

# Python script
python run_project.py logs backend
python run_project.py logs frontend
```

### **Check Health**

```bash
# Makefile only
make health         # Check service health
make ports          # Check port usage
```

### **Service Status**

```bash
# All scripts
./run-project.sh status
make status
python run_project.py status
```

## 🚨 Troubleshooting

### **Common Issues**

1. **Port Already in Use**

   ```bash
   # Kill processes on specific ports
   sudo lsof -ti:8080 | xargs kill -9  # Backend port
   sudo lsof -ti:3000 | xargs kill -9  # Frontend port
   ```

2. **Database Issues**

   ```bash
   # Reset database
   make db-reset

   # Or manually
   sudo -u postgres dropdb collexus
   sudo -u postgres createdb collexus
   ```

3. **Dependency Issues**

   ```bash
   # Reinstall dependencies
   make install

   # Or clean and reinstall
   make clean
   make install
   ```

### **Reset Everything**

```bash
# Stop all services
./run-project.sh stop

# Clean up
./run-project.sh clean

# Start fresh
./run-project.sh start
```

## 🔄 Development Workflow

### **Daily Development**

```bash
# Start development environment
make dev

# Or with shell script
./run-project.sh start
./run-project.sh logs backend &    # In background
./run-project.sh logs frontend &   # In background
```

### **Testing Changes**

```bash
# Test backend changes
make test-backend

# Test frontend changes
make test-frontend

# Test everything
make test
```

### **Building for Production**

```bash
# Build all components
make prod-build

# Start production services
make prod-start
```

## 📝 Configuration

### **Ports**

- **Backend**: 8080 (configurable in scripts)
- **Frontend**: 3000 (configurable in scripts)

### **Database**

- **Name**: collexus
- **User**: postgres (system user)
- **Host**: localhost
- **Port**: 5432 (default PostgreSQL)

### **Admin Account**

- **Email**: admin@demo.edu
- **Password**: Admin@123

## 🌟 Features

### **Shell Script**

- ✅ **Automatic dependency checking**
- ✅ **PostgreSQL management**
- ✅ **Database setup**
- ✅ **Service monitoring**
- ✅ **Log management**
- ✅ **PID tracking**
- ✅ **Error handling**
- ✅ **Cross-platform support**

### **Makefile**

- ✅ **Quick commands**
- ✅ **Development workflow**
- ✅ **Testing integration**
- ✅ **Production builds**
- ✅ **Database management**

### **Python Script**

- ✅ **Cross-platform**
- ✅ **Easy to modify**
- ✅ **Process management**
- ✅ **Signal handling**
- ✅ **Real-time monitoring**

## 🎯 Recommendations

### **For New Users**

- Start with the **shell script** (`run-project.sh`)
- Use `./run-project.sh help` to see all options
- Use `./run-project.sh status` to check system health

### **For Developers**

- Use the **Makefile** for quick development tasks
- Use `make dev` for development environment
- Use `make test` for testing

### **For System Administrators**

- Use the **shell script** for production deployment
- Use `./run-project.sh clean` for maintenance
- Monitor logs with `./run-project.sh logs [service]`

## 📚 Additional Resources

- **Project README**: See main README.md for project overview
- **API Documentation**: Backend API docs at http://localhost:8080
- **Frontend**: Access the application at http://localhost:3000
- **Backend Health**: Check at http://localhost:8080/actuator/health

---

**Happy coding! 🚀✨**


