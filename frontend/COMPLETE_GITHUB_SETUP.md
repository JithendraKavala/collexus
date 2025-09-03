# Complete GitHub OAuth Setup Guide

This guide will walk you through setting up the complete GitHub OAuth integration with database storage and encryption.

## 🚀 Quick Start

### 1. Run the Setup Script

```bash
cd frontend
./setup-github-oauth.sh
```

### 2. Create GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: `Collexus Student Portal`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/dashboard/student/github/callback`
4. Click "Register application"
5. Copy the **Client ID** and **Client Secret**

### 3. Update Environment Variables

```bash
# Edit the .env.local file
nano .env.local
# or
code .env.local
```

Replace the placeholder values:

```env
GITHUB_CLIENT_ID=your_actual_client_id_here
GITHUB_CLIENT_SECRET=your_actual_client_secret_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Restart Development Server

```bash
npm run dev
```

## 🗄️ Database Integration

### 1. Run Database Migration

The backend includes a new migration for external accounts:

```bash
cd ../backend
./mvnw flyway:migrate
```

### 2. Database Schema

The migration creates the `external_accounts` table with:

- User association
- Provider information (GitHub, Google, etc.)
- Encrypted token storage
- OAuth scopes
- Sync timestamps
- Revocation status

## 🔐 Security Features

### 1. Token Encryption

- Access tokens are encrypted before database storage
- AES encryption with configurable keys
- Secure token retrieval and decryption

### 2. OAuth Security

- State parameter validation
- Secure redirect URI validation
- Proper scope management
- Token expiration handling

### 3. Database Security

- Foreign key constraints
- Unique constraints for provider accounts
- Cascade deletion on user removal
- Indexed queries for performance

## 🧪 Testing the Integration

### 1. Start the Application

```bash
# Terminal 1: Backend
cd backend
./mvnw spring-boot:run

# Terminal 2: Frontend
cd frontend
npm run dev
```

### 2. Test Student Login

1. Go to `http://localhost:3000/auth/login`
2. Use credentials:
   - **Roll Number**: `24A81A0101`
   - **Password**: `student123`

### 3. Test GitHub Integration

1. Navigate to `/dashboard/student/github`
2. Click "Connect GitHub Account"
3. Authorize the application on GitHub
4. View your real repositories and statistics

## 📊 Real GitHub Features

### 1. Repository Management

- **Real Data**: Actual GitHub repositories
- **Live Stats**: Current star counts, forks, watchers
- **Programming Languages**: Real language detection
- **Topics**: GitHub repository topics
- **Activity**: Last push dates and updates

### 2. Statistics Dashboard

- **Total Repositories**: Public and private counts
- **Engagement Metrics**: Stars, forks, watchers
- **Language Distribution**: Programming language breakdown
- **Activity Timeline**: Recent repository activity

### 3. Import Functionality

- **Repository Selection**: Choose repos to import
- **Bulk Import**: Import multiple repositories
- **Metadata Preservation**: Keep all GitHub metadata
- **Project Creation**: Convert repos to projects

## 🔧 API Endpoints

### OAuth Flow

- `GET /api/projects/oauth/github/start` - Start OAuth flow
- `POST /api/projects/oauth/github/callback` - Handle OAuth callback

### Account Management

- `GET /api/projects/github/status` - Get account status
- `POST /api/projects/github/unlink` - Unlink account
- `POST /api/projects/github/sync` - Sync repositories

### Repository Access

- `GET /api/projects/github/repos` - Fetch repositories
- `GET /api/projects/github/stats` - Get statistics
- `POST /api/projects/import-github` - Import repositories

## 🛠️ Backend Services

### 1. ExternalAccountService

- Database operations for external accounts
- Token encryption/decryption
- Account linking/unlinking
- Sync time management

### 2. GitHubOAuthService

- OAuth flow management
- GitHub API integration
- User information fetching
- Token exchange

### 3. ProjectService

- Project creation from GitHub repos
- Repository metadata handling
- Import functionality
- Statistics calculation

## 🚨 Error Handling

### 1. OAuth Errors

- Invalid client credentials
- Authorization denied
- Network connectivity issues
- Token expiration

### 2. API Errors

- GitHub API rate limiting
- Invalid access tokens
- Repository access denied
- Network timeouts

### 3. Database Errors

- Connection failures
- Constraint violations
- Encryption/decryption errors
- Transaction rollbacks

## 📈 Performance Optimizations

### 1. Database Indexing

- User ID indexes
- Provider indexes
- Username indexes
- Timestamp indexes

### 2. API Caching

- Repository data caching
- Statistics caching
- User information caching
- Rate limit handling

### 3. Background Jobs

- Repository synchronization
- Statistics updates
- Token refresh
- Cleanup tasks

## 🔄 Production Deployment

### 1. Environment Configuration

```env
# Production environment variables
GITHUB_CLIENT_ID=prod_client_id
GITHUB_CLIENT_SECRET=prod_client_secret
NEXT_PUBLIC_APP_URL=https://yourdomain.com
DATABASE_URL=postgresql://user:pass@host:port/db
```

### 2. GitHub OAuth App Updates

- Update Homepage URL to production domain
- Update Authorization callback URL
- Configure production scopes
- Set up webhook endpoints

### 3. Security Enhancements

- Use proper key management system
- Implement HTTPS everywhere
- Add rate limiting
- Set up monitoring and logging

## 🐛 Troubleshooting

### Common Issues

1. **"GitHub OAuth not configured"**

   ```bash
   # Check environment variables
   cat .env.local
   # Restart server
   npm run dev
   ```

2. **"Invalid redirect URI"**
   - Verify callback URL in GitHub OAuth app
   - Check port number (3002 for development)
   - Ensure exact URL match

3. **"Access token expired"**
   - User needs to reconnect GitHub account
   - Check token refresh implementation
   - Verify GitHub app permissions

4. **"Database connection failed"**
   ```bash
   # Check database status
   docker ps
   # Run migrations
   ./mvnw flyway:migrate
   ```

### Debug Information

- Check browser console for frontend errors
- Check server logs for backend errors
- Verify GitHub OAuth app settings
- Test API endpoints directly

## 🎯 Next Steps

### 1. Enhanced Features

- [ ] Repository webhook integration
- [ ] Automated project updates
- [ ] Team collaboration features
- [ ] Advanced statistics and analytics

### 2. Security Improvements

- [ ] JWT token management
- [ ] Role-based access control
- [ ] Audit logging
- [ ] Data encryption at rest

### 3. Performance Optimizations

- [ ] Redis caching layer
- [ ] Background job processing
- [ ] CDN integration
- [ ] Database query optimization

### 4. User Experience

- [ ] Mobile-responsive design
- [ ] Dark mode support
- [ ] Accessibility improvements
- [ ] Internationalization

## ✅ Verification Checklist

- [ ] GitHub OAuth app created
- [ ] Environment variables configured
- [ ] Database migration completed
- [ ] Development server running
- [ ] Student login working
- [ ] GitHub connection successful
- [ ] Repository data loading
- [ ] Statistics displaying correctly
- [ ] Import functionality working
- [ ] Error handling tested

## 🎉 Success!

Your GitHub OAuth integration is now complete with:

- ✅ Real GitHub account linking
- ✅ Database storage with encryption
- ✅ Repository management
- ✅ Statistics and analytics
- ✅ Import functionality
- ✅ Security best practices
- ✅ Error handling
- ✅ Production-ready architecture

The integration provides a complete, professional GitHub experience for students to showcase their work and manage their projects! 🚀
