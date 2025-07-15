#!/bin/bash

# Voicebot Platform Setup Script

echo "🚀 Setting up Voicebot Platform..."

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is required but not installed."
    exit 1
fi

if ! command -v wrangler &> /dev/null; then
    echo "⚠️  Wrangler CLI not found. Installing..."
    npm install -g wrangler
fi

echo "✅ Prerequisites check complete"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment files
echo "🔧 Setting up environment configuration..."

if [ ! -f ".env.local" ]; then
    cat > .env.local << EOF
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token

# Google AI Studio
GOOGLE_AI_API_KEY=your_google_ai_api_key

# JWT Secret
JWT_SECRET=your_jwt_secret_here

# Cloudflare Configuration
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token

# Development
NODE_ENV=development
EOF
    echo "📝 Created .env.local template. Please fill in your API keys."
else
    echo "✅ .env.local already exists"
fi

# Cloudflare setup instructions
echo "☁️  Cloudflare Setup Instructions:"
echo "1. Run 'wrangler login' to authenticate"
echo "2. Create D1 database: 'wrangler d1 create voicebot-platform'"
echo "3. Create KV namespace: 'wrangler kv:namespace create CACHE'"
echo "4. Create R2 bucket: 'wrangler r2 bucket create voicebot-audio'"
echo "5. Update wrangler.toml with the generated IDs"

echo "🎉 Setup complete! Next steps:"
echo "1. Configure your API keys in .env.local"
echo "2. Set up Cloudflare services (see instructions above)"
echo "3. Run 'npm run dev' to start development"