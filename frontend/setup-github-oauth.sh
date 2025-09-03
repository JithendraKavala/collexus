#!/bin/bash

echo "🚀 GitHub OAuth Setup Script"
echo "=============================="
echo ""

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "✅ .env.local file already exists"
else
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# GitHub OAuth Configuration
# Get these from: https://github.com/settings/developers
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here

# App URL (for OAuth redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database Configuration (if needed)
DATABASE_URL=postgresql://collexus:collexus@localhost:5432/collexus
EOF
    echo "✅ .env.local file created"
fi

echo ""
echo "📋 Next Steps:"
echo "1. Go to https://github.com/settings/developers"
echo "2. Click 'New OAuth App'"
echo "3. Fill in the details:"
echo "   - Application name: Collexus Student Portal"
echo "   - Homepage URL: http://localhost:3000"
echo "   - Authorization callback URL: http://localhost:3000/dashboard/student/github/callback"
echo "4. Click 'Register application'"
echo "5. Copy the Client ID and Client Secret"
echo "6. Update the .env.local file with your credentials"
echo ""
echo "🔧 To update .env.local:"
echo "   nano .env.local"
echo "   # or"
echo "   code .env.local"
echo ""
echo "🔄 After updating, restart the development server:"
echo "   npm run dev"
echo ""
echo "✅ Setup complete! Your GitHub OAuth integration is ready to use."
