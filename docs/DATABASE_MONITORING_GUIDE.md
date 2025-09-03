# Database Monitoring Guide for Collexus

## 🚀 **Quick Start with pgAdmin**

### **1. Start the Services**

```bash
cd infra
docker-compose up -d
```

### **2. Access pgAdmin**

- **URL**: http://localhost:5050
- **Email**: admin@admin.com
- **Password**: admin

### **3. Connect to Your Database**

1. **Right-click on "Servers"** → **"Register"** → **"Server..."**
2. **General Tab:**
   - **Name**: Collexus Local
3. **Connection Tab:**
   - **Host**: `db` (Docker service name)
   - **Port**: `5432` (Internal Docker port)
   - **Database**: `collexus`
   - **Username**: `collexus`
   - **Password**: `collexus`

## 🗄️ **Alternative Tools**

### **DBeaver (Desktop App)**

- **Download**: https://dbeaver.io/download/
- **Connection**:
  - Host: `localhost`
  - Port: `5433`
  - Database: `collexus`
  - Username: `collexus`
  - Password: `collexus`

### **TablePlus (Modern UI)**

- **Download**: https://tableplus.com/
- **Same connection details** as DBeaver

### **psql (Command Line)**

```bash
# Connect to database
psql -h localhost -U collexus -d collexus -p 5433

# Common commands
\dt                    # List tables
\d users              # Describe table structure
\d user_roles         # Describe user_roles table
SELECT * FROM users;   # View users
SELECT * FROM user_roles; # View user roles
\q                    # Quit
```

## 🔍 **Useful Queries for Development**

### **Check User Roles**

```sql
SELECT u.email, u.name, ur.role
FROM users u
JOIN user_roles ur ON u.id = ur.user_id;
```

### **Check Recent Users**

```sql
SELECT email, name, created_at, status
FROM users
ORDER BY created_at DESC;
```

### **Check Student Profiles**

```sql
SELECT u.email, u.name, sp.batch_year, sp.semester
FROM users u
JOIN student_profiles sp ON u.id = sp.user_id;
```

### **Check Database Size**

```sql
SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

## 🛠️ **Troubleshooting**

### **pgAdmin Connection Issues**

- **Error**: "Could not connect to server"
  - **Solution**: Ensure Docker containers are running: `docker-compose ps`
  - **Solution**: Check if database is healthy: `docker-compose logs db`

### **Port Conflicts**

- **Error**: "Address already in use"
  - **Solution**: Change port in docker-compose.yml: `"5051:80"`

### **Reset pgAdmin Data**

```bash
# Stop services
docker-compose down

# Remove pgAdmin volume
docker volume rm infra_pgadmin_data

# Restart services
docker-compose up -d
```

## 📊 **Monitoring Features**

### **pgAdmin Features**

- **Table Data Browser** - View/edit data like Prisma Studio
- **Query Tool** - Execute SQL queries
- **Schema Browser** - Navigate tables, views, functions
- **Backup/Restore** - Database management
- **User Management** - Manage database users

### **Performance Monitoring**

- **Query Statistics** - Slow query analysis
- **Connection Monitoring** - Active connections
- **Table Statistics** - Row counts, sizes

## 🔐 **Security Notes**

- **Default credentials** are for development only
- **Change passwords** in production
- **Use environment variables** for sensitive data
- **Restrict access** to localhost in production

## 📝 **Environment Variables (Optional)**

You can customize pgAdmin settings:

```yaml
environment:
  PGADMIN_DEFAULT_EMAIL: ${PGADMIN_EMAIL:-admin@admin.com}
  PGADMIN_DEFAULT_PASSWORD: ${PGADMIN_PASSWORD:-admin}
  PGADMIN_CONFIG_SERVER_MODE: "False"
  PGADMIN_CONFIG_MASTER_PASSWORD_REQUIRED: "False"
```

## 🎯 **Next Steps**

1. **Start the services**: `docker-compose up -d`
2. **Access pgAdmin**: http://localhost:5050
3. **Connect to database** using the connection details above
4. **Explore your data** like you would in Prisma Studio!

---

**Happy Database Monitoring! 🎉**
