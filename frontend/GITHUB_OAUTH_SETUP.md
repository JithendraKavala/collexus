# GitHub OAuth Setup Guide

This guide explains how to set up GitHub OAuth integration for the Projects module.

## 1. Create a GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the following details:
   - **Application name**: Collexus Projects
   - **Homepage URL**: `http://localhost:3001` (for development)
   - **Authorization callback URL**: `http://localhost:3001/dashboard/projects/github/callback`
4. Click "Register application"
5. Note down the **Client ID** and **Client Secret**

## 2. Environment Variables

Add the following environment variables to your `.env.local` file:

```env
# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# App URL (for OAuth redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

## 3. Backend Configuration

In your Spring Boot backend, add the GitHub OAuth configuration:

```yaml
# application.yml
github:
  client-id: ${GITHUB_CLIENT_ID}
  client-secret: ${GITHUB_CLIENT_SECRET}
  redirect-uri: ${NEXT_PUBLIC_APP_URL}/dashboard/projects/github/callback
```

## 4. OAuth Flow

The GitHub OAuth flow works as follows:

1. **User clicks "Connect GitHub"** → Frontend calls `/api/projects/oauth/github/start`
2. **User is redirected to GitHub** → GitHub OAuth authorization page
3. **User authorizes the app** → GitHub redirects to callback URL with code
4. **Frontend handles callback** → Exchanges code for access token via backend
5. **Backend stores account info** → Links GitHub account to user
6. **User can import repositories** → Fetch and import GitHub repositories

## 5. Required Scopes

The OAuth app requests the following scopes:

- `read:user` - Read user profile information
- `user:email` - Read user email addresses
- `repo` - Access to public and private repositories

## 6. Testing

1. Start your development server: `npm run dev`
2. Go to `/dashboard/projects/github`
3. Click "Connect GitHub Account"
4. Authorize the application on GitHub
5. You should be redirected back with a connected account

## 7. Production Setup

For production deployment:

1. Update the OAuth app settings:
   - **Homepage URL**: Your production domain
   - **Authorization callback URL**: `https://yourdomain.com/dashboard/projects/github/callback`
2. Update environment variables with production values
3. Ensure HTTPS is enabled for security

## 8. Security Considerations

- Never commit client secrets to version control
- Use environment variables for all sensitive configuration
- Implement proper token encryption in the database
- Consider implementing token refresh logic
- Add rate limiting for API calls

## 9. Troubleshooting

### Common Issues:

1. **"Invalid redirect URI"**
   - Ensure the callback URL in GitHub OAuth app matches exactly
   - Check for trailing slashes or protocol mismatches

2. **"Client ID not found"**
   - Verify the `GITHUB_CLIENT_ID` environment variable is set
   - Check that the OAuth app is properly configured

3. **"Access denied"**
   - User may have denied authorization
   - Check that required scopes are requested

4. **"Token exchange failed"**
   - Verify the `GITHUB_CLIENT_SECRET` is correct
   - Check network connectivity to GitHub API

## 10. API Endpoints

The following API endpoints are available for GitHub integration:

- `GET /api/projects/oauth/github/start` - Start OAuth flow
- `POST /api/projects/oauth/github/callback` - Handle OAuth callback
- `GET /api/projects/github/status` - Get GitHub account status
- `GET /api/projects/github/repos` - List user repositories
- `POST /api/projects/github/sync` - Sync repositories
- `POST /api/projects/github/unlink` - Unlink GitHub account
- `POST /api/projects/import-github` - Import repositories as projects
