# Voicebot Management Platform

A comprehensive cloud-native platform for creating, managing, and deploying intelligent voicebots that act as MCP (Model Context Protocol) clients.

## Overview

This platform enables users to create sophisticated voice-based AI assistants through an intuitive web interface, leveraging Twilio's voice infrastructure, Google AI Studio for speech processing, and Cloudflare's edge computing platform for global scale.

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│  Admin Frontend │────│  Cloudflare API  │────│  Voicebot Agent │
│   (Next.js)     │    │   (Workers)      │    │   (MCP Client)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │                         │
                        ┌───────▼──────┐         ┌────────▼────────┐
                        │  Cloudflare  │         │  Google AI      │
                        │  D1 + Vector │         │  Studio API     │
                        └──────────────┘         └─────────────────┘
                                │
                        ┌───────▼──────┐
                        │  Twilio      │
                        │  Voice API   │
                        └──────────────┘
```

## Project Structure

- **`apps/frontend`** - Next.js admin dashboard for voicebot management
- **`apps/api`** - Cloudflare Workers API and webhook handlers
- **`apps/voicebot-agent`** - MCP-based conversational agent
- **`packages/shared`** - Common types, utilities, and constants
- **`packages/database`** - Database schemas and migrations for Cloudflare D1
- **`packages/mcp-client`** - Reusable MCP client library

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   ```

3. **Start development servers:**
   ```bash
   npm run dev
   ```

## Testing

### Frontend E2E Testing

The project includes a comprehensive Playwright test suite located in `test-frontend/` that validates all major frontend functionality:

**Run tests locally:**
```bash
cd test-frontend
npm install
npm run dev  # Starts Next.js dev server
npx playwright test  # Runs E2E tests
```

**Test coverage includes:**
- ✅ Dashboard metrics and navigation
- ✅ Agent management (search, filtering, cards)  
- ✅ Conversation tracking and table display
- ✅ Cross-browser testing (Chrome, Firefox, Safari)
- ✅ Mobile responsiveness validation
- ✅ Phone number and duration formatting
- ✅ Status badge display

**Test reports:**
- HTML reports available at `http://localhost:9323` after test execution
- Screenshots and videos captured for failed tests
- Detailed error context and debugging information

## Prerequisites

- Node.js 18+ and npm 8+
- Cloudflare account with Workers, D1, and Vectorize access
- Twilio account with Programmable Voice
- Google AI Studio API access

## Documentation

See [`PRD.md`](./PRD.md) for comprehensive product requirements and technical specifications.

## License

MIT License - see LICENSE file for details.