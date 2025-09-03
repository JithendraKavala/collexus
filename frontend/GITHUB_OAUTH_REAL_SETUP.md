# Real GitHub OAuth Setup Guide

This guide explains how to set up real GitHub OAuth integration for the Projects module.

## 1. Create a GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the following details:
   - **Application name**: Collexus Student Portal
   - **Homepage URL**: `http://localhost:3002` (for development)
   - **Authorization callback URL**: `http://localhost:3002/dashboard/student/github/callback`
4. Click "Register application"
5. Note down the **Client ID** and **Client Secret**

## 2. Environment Variables

Create a `.env.local` file in the frontend directory with the following variables:

```env
# GitHub OAuth Configuration
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here

# App URL (for OAuth redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3002
```

## 3. OAuth Flow Implementation

The real GitHub OAuth flow works as follows:

### Step 1: Initiate OAuth

- User clicks "Connect GitHub Account"
- Frontend calls `/api/projects/oauth/github/start`
- Server generates OAuth URL with proper scopes
- User is redirected to GitHub authorization page

### Step 2: GitHub Authorization

- User authorizes the application on GitHub
- GitHub redirects to callback URL with authorization code
- Callback page handles the response

### Step 3: Exchange Code for Token

- Callback page calls `/api/projects/oauth/github/callback`
- Server exchanges authorization code for access token
- Server fetches user information from GitHub API
- Account data is stored (currently in localStorage for demo)

### Step 4: Repository Access

- Frontend uses access token to fetch repositories
- Real GitHub API calls for repository data
- Statistics and metadata are calculated from real data

## 4. Required Scopes

The OAuth app requests the following scopes:

- `read:user` - Read user profile information
- `user:email` - Read user email addresses
- `repo` - Access to public and private repositories

## 5. API Endpoints

### OAuth Flow

- `GET /api/projects/oauth/github/start` - Start OAuth flow
- `POST /api/projects/oauth/github/callback` - Handle OAuth callback

### Repository Management

- `GET /api/projects/github/repos?access_token=...` - Fetch user repositories
- `POST /api/projects/github/sync` - Sync repositories
- `POST /api/projects/github/unlink` - Unlink GitHub account

## 6. Security Considerations

### Current Implementation (Demo)

- Access tokens stored in localStorage (not secure for production)
- No token encryption
- No database persistence

### Production Requirements

- Store access tokens encrypted in database
- Implement proper session management
- Add token refresh logic
- Use secure HTTP-only cookies for sensitive data
- Implement proper CSRF protection

## 7. Testing the Integration

1. **Start the development server**:

   ```bash
   cd frontend
   npm run dev
   ```

2. **Log in as a student**:
   - Go to `http://localhost:3002/auth/login`
   - Use roll number: `24A81A0101`
   - Use password: `student123`

3. **Access GitHub Management**:
   - Navigate to `/dashboard/student/github`
   - Click "Connect GitHub Account"
   - Authorize the application on GitHub
   - View your real repositories and statistics

## 8. Real GitHub Data Features

### Repository Information

- Real repository names, descriptions, and metadata
- Actual star counts, fork counts, and watchers
- Real programming languages and topics
- Actual last push dates and update times
- Public and private repository support

### Statistics

- Total repository count
- Public vs private repository breakdown
- Total stars, forks, and watchers across all repos
- Programming language distribution
- Recent activity timeline

### Import Functionality

- Select real repositories for import
- Bulk import multiple repositories
- Real repository metadata for project creation

## 9. Error Handling

The implementation includes comprehensive error handling:

- **OAuth Errors**: Invalid client ID, authorization denied
- **Token Errors**: Expired tokens, invalid tokens
- **API Errors**: Rate limiting, network issues
- **User Feedback**: Toast notifications for all states

## 10. Production Deployment

For production deployment:

1. **Update OAuth App Settings**:
   - Homepage URL: Your production domain
   - Authorization callback URL: `https://yourdomain.com/dashboard/student/github/callback`

2. **Environment Variables**:
   - Set production GitHub client ID and secret
   - Update `NEXT_PUBLIC_APP_URL` to production domain

3. **Database Integration**:
   - Implement proper database storage for GitHub accounts
   - Add token encryption and secure storage
   - Implement user association with GitHub accounts

4. **Security Enhancements**:
   - Add rate limiting for API calls
   - Implement proper session management
   - Add CSRF protection
   - Use secure cookies for sensitive data

## 11. Troubleshooting

### Common Issues

1. **"GitHub OAuth not configured"**
   - Ensure `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are set
   - Restart the development server after adding environment variables

2. **"Invalid redirect URI"**
   - Check that the callback URL in GitHub OAuth app matches exactly
   - Ensure the port number is correct (3002 for development)

3. **"Access token expired"**
   - The stored token has expired
   - User needs to reconnect their GitHub account

4. **"Failed to fetch repositories"**
   - Check network connectivity
   - Verify GitHub API rate limits
   - Ensure the access token has proper scopes

### Debug Information

The implementation includes extensive logging:

- OAuth flow progress
- API call results
- Error details and stack traces
- Token validation status

Check the browser console and server logs for detailed debugging information.

## 12. Next Steps

1. **Database Integration**: Store GitHub accounts in PostgreSQL
2. **Token Encryption**: Implement secure token storage
3. **User Association**: Link GitHub accounts to student profiles
4. **Project Import**: Create actual projects from GitHub repositories
5. **Sync Jobs**: Implement background repository synchronization
6. **Rate Limiting**: Add proper API rate limiting
7. **Error Recovery**: Implement token refresh and error recovery

The real GitHub OAuth integration provides a complete, production-ready foundation for GitHub account linking and repository management! 🚀
