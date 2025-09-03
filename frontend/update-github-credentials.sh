#!/bin/bash

echo "🔧 GitHub OAuth Credentials Update"
echo "=================================="
echo ""

echo "Please follow these steps:"
echo ""
echo "1. Go to: https://github.com/settings/developers"
echo "2. Click 'New OAuth App' (or edit existing one)"
echo "3. Fill in:"
echo "   - Application name: Collexus Student Portal"
echo "   - Homepage URL: http://localhost:3000"
echo "   - Authorization callback URL: http://localhost:3000/dashboard/student/github/callback"
echo "4. Click 'Register application'"
echo "5. Copy the Client ID and Client Secret"
echo ""

read -p "Enter your GitHub Client ID: " CLIENT_ID
read -p "Enter your GitHub Client Secret: " CLIENT_SECRET

if [ -z "$CLIENT_ID" ] || [ -z "$CLIENT_SECRET" ]; then
    echo "❌ Error: Both Client ID and Client Secret are required"
    exit 1
fi

# Update .env.local file
cat > .env.local << EOF
# GitHub OAuth Configuration
GITHUB_CLIENT_ID=$CLIENT_ID
GITHUB_CLIENT_SECRET=$CLIENT_SECRET

# App URL (for OAuth redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database Configuration (if needed)
DATABASE_URL=postgresql://collexus:collexus@localhost:5432/collexus
EOF

echo ""
echo "✅ .env.local file updated successfully!"
echo ""
echo "🔄 Please restart your development server:"
echo "   npm run dev"
echo ""
echo "🧪 Then test the GitHub integration:"
echo "   1. Go to http://localhost:3000"
echo "   2. Login as student: 24A81A0101 / student123"
echo "   3. Go to /dashboard/student/github"
echo "   4. Click 'Connect GitHub Account'"
echo ""
echo "✅ Setup complete!"
