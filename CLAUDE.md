# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a cloud-native voicebot management platform that enables creation and deployment of intelligent voice assistants. The system uses:
- **Next.js frontend** for the admin dashboard
- **Cloudflare Workers API** for backend services
- **MCP (Model Context Protocol) agents** for conversational AI
- **Twilio** for voice infrastructure
- **Google AI Studio** for speech processing

## Architecture

The project is a monorepo with three main applications:
- `apps/frontend` - Next.js admin dashboard with Tailwind CSS
- `apps/api` - Cloudflare Workers using Hono framework
- `apps/voicebot-agent` - MCP-based conversational agent

Shared packages include database schemas, MCP client library, and common utilities.

## Development Commands

**Root level (uses Turbo for orchestration):**
```bash
npm run dev        # Start all development servers
npm run build      # Build all apps and packages
npm run lint       # Lint all projects
npm run test       # Run all tests
npm run type-check # TypeScript checking across all projects
npm run deploy     # Deploy all deployable services
npm run setup      # Initial project setup
```

**Testing Commands:**
```bash
# Frontend E2E Tests (Playwright)
cd test-frontend
npm install
npm run dev                    # Start Next.js dev server (required for tests)
npx playwright test           # Run all E2E tests
npx playwright test --ui      # Run tests with UI mode
npx playwright show-report   # View HTML test report

# Unit Tests (Jest + React Testing Library)
cd apps/frontend
npm run test                  # Run Jest unit tests
npm run test:watch           # Run tests in watch mode
npm run test:coverage        # Generate coverage report
```

**Frontend development:**
```bash
cd apps/frontend
npm run dev        # Next.js dev server
npm run build      # Production build
npm run type-check # TypeScript checking only
```

**API development (Cloudflare Workers):**
```bash
cd apps/api
npm run dev        # Wrangler dev server
npm run deploy     # Deploy to Cloudflare
npm run build      # Wrangler build
```

**Voicebot agent development:**
```bash
cd apps/voicebot-agent
npm run dev        # Watch mode with tsx
npm run build      # Build with tsup
npm run start      # Run built version
```

## Cloudflare Configuration

The API uses Cloudflare Workers with multiple services:
- **D1 Database** (`DB` binding) for structured data
- **KV Storage** (`CACHE` binding) for caching
- **Vectorize** (`VECTORIZE` binding) for semantic search
- **R2 Storage** (`AUDIO_STORAGE` binding) for audio files

Required secrets (set via `wrangler secret put`):
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `GOOGLE_AI_API_KEY`
- `JWT_SECRET`

## MCP Integration

The voicebot agent implements the Model Context Protocol as a client, connecting to various MCP servers for enhanced capabilities. The `@modelcontextprotocol/sdk` is used for WebSocket connections and message handling.

## Prerequisites

- Node.js 18+ and npm 8+
- Wrangler CLI (auto-installed via setup script)
- Cloudflare account with Workers, D1, KV, Vectorize, and R2 access
- Twilio account with Programmable Voice
- Google AI Studio API access

## Initial Setup

Run `npm run setup` or `./scripts/setup.sh` to:
1. Check prerequisites
2. Install dependencies
3. Create `.env.local` template
4. Display Cloudflare setup instructions

The setup script provides specific commands for creating Cloudflare resources and updating the `wrangler.toml` configuration.