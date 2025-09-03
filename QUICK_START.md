# 🚀 Quick Start Guide - Collexus Project

Get your Collexus project up and running in minutes! 🎯

## ⚡ **One Command to Start Everything**

```bash
# Option 1: Shell Script (Recommended)
./run-project.sh

# Option 2: Makefile
make start

# Option 3: Python Script
python run_project.py
```

## 🔧 **What Happens Automatically**

✅ **Dependency Check** - Java, Maven, Node.js, npm  
✅ **PostgreSQL Start** - Database service management  
✅ **Database Setup** - Creates 'collexus' database  
✅ **Backend Start** - Spring Boot on port 8080  
✅ **Frontend Start** - Next.js on port 3000  
✅ **Health Monitoring** - Waits for services to be ready

## 🌐 **Access Your Application**

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Health Check**: http://localhost:8080/actuator/health

## 🔑 **Default Admin Login**

- **Email**: `admin@demo.edu`
- **Password**: `Admin@123`

## 🛑 **Stop Everything**

```bash
# Option 1: Shell Script
./run-project.sh stop

# Option 2: Makefile
make stop

# Option 3: Python Script
python run_project.py stop
```

## 📊 **Check Status**

```bash
# All options work the same
./run-project.sh status
make status
python run_project.py status
```

## 📝 **View Logs**

```bash
# Backend logs
./run-project.sh logs backend
make logs SERVICE=backend
python run_project.py logs backend

# Frontend logs
./run-project.sh logs frontend
make logs SERVICE=frontend
python run_project.py logs frontend
```

## 🚨 **Troubleshooting**

### **Port Already in Use**

```bash
# Kill processes on ports
sudo lsof -ti:8080 | xargs kill -9  # Backend
sudo lsof -ti:3000 | xargs kill -9  # Frontend
```

### **Reset Everything**

```bash
./run-project.sh stop
./run-project.sh clean
./run-project.sh start
```

### **Database Issues**

```bash
make db-reset  # Drop and recreate database
```

## 🎯 **Development Workflow**

```bash
# Start development environment with logs
make dev

# Run tests
make test

# Build for production
make prod-build
```

## 📚 **Need More Info?**

- **Full Documentation**: `PROJECT_SCRIPTS.md`
- **Help Commands**:
  - `./run-project.sh help`
  - `make help`
  - `python run_project.py help`

---

**That's it! Your Collexus project should be running in under 2 minutes! 🚀✨**


