# Testing Guide

Comprehensive testing strategy for the Voicebot Management Platform.

## Overview

The project includes multiple testing layers:
- **Unit Tests** - Jest + React Testing Library for component testing
- **E2E Tests** - Playwright for cross-browser integration testing
- **API Tests** - Worker-specific testing with Vitest (planned)

## Frontend Testing

### Unit Tests (Jest + React Testing Library)

Located in `apps/frontend/src/**/__tests__/`

**Run unit tests:**
```bash
cd apps/frontend
npm run test                  # Run all unit tests
npm run test:watch           # Watch mode for development
npm run test:coverage        # Generate coverage report
```

**Test structure:**
- `components/ui/__tests__/` - UI component tests (Button, Card, Badge)
- `components/layout/__tests__/` - Layout component tests (Sidebar, Header)
- `app/*/__tests__/` - Page component tests
- `lib/__tests__/` - Utility and API client tests

### E2E Tests (Playwright)

Located in `test-frontend/tests/`

**Setup and run:**
```bash
cd test-frontend
npm install                   # Install dependencies
npm run dev                   # Start Next.js dev server (required)
npx playwright test          # Run all E2E tests
npx playwright test --ui     # Interactive UI mode
npx playwright show-report  # View HTML report
```

**Test coverage:**
- ✅ **Dashboard** - Metrics display, navigation, alerts, recent conversations
- ✅ **Agents** - Search functionality, filtering, agent cards, action buttons
- ✅ **Conversations** - Table display, phone formatting, duration formatting, status badges
- ✅ **Cross-browser** - Chrome, Firefox, Safari testing
- ✅ **Mobile** - Responsive design validation on mobile viewports
- ✅ **Navigation** - Sidebar links and page routing

**Browser configurations:**
- Desktop: Chrome, Firefox, Safari
- Mobile: Chrome (Pixel 5), Safari (iPhone 12)

### Test Configuration

**Playwright Config** (`test-frontend/playwright.config.ts`):
- Base URL: `http://localhost:3000`
- Parallel execution enabled
- Screenshots and videos on failure
- Trace collection for debugging
- HTML and JSON reporting

**Jest Config** (`apps/frontend/jest.config.js`):
- React Testing Library setup
- TypeScript support
- Module path mapping
- Coverage reporting

## Test Data

Tests use realistic mock data that matches the PRD specifications:

**Dashboard Metrics:**
- Total Agents: 5
- Active Conversations: 2  
- Success Rate: 94.2%
- Avg Response Time: 1.2s

**Agent Examples:**
- Customer Support Bot (Active)
- Sales Assistant (Active)  
- Technical Support Agent (Draft)

**Conversation Data:**
- Phone numbers in format: `+1 (555) XXX-XXXX`
- Duration in format: `MM:SS`
- Status badges: Active, Completed, Failed

## Test Reports

**Playwright Reports:**
- HTML report served at `http://localhost:9323`
- Screenshots for failed tests
- Video recordings of test execution
- Error context and debugging information
- Results exported to JSON format

**Jest Reports:**
- Terminal output with pass/fail status
- Coverage reports in `coverage/` directory
- HTML coverage reports available

## CI/CD Integration

**GitHub Actions** (planned):
```yaml
# .github/workflows/test.yml
- Frontend unit tests on every PR
- E2E tests on main branch pushes
- Cross-browser testing matrix
- Test result reporting and artifacts
```

**Quality Gates:**
- Unit test coverage > 80%
- E2E tests must pass for deployment
- No failing tests in main branch

## Debugging Tests

**Playwright debugging:**
```bash
# Run in debug mode
npx playwright test --debug

# Run specific test file
npx playwright test dashboard.spec.ts

# Run with headed browser
npx playwright test --headed

# Generate trace files
npx playwright test --trace on
```

**Jest debugging:**
```bash
# Run specific test file
npm run test Button.test.tsx

# Debug with Node.js inspector
npm run test -- --inspect-brk

# Update snapshots
npm run test -- --updateSnapshot
```

## Best Practices

**E2E Tests:**
- Use page object models for complex interactions
- Wait for elements with proper timeouts
- Test user workflows, not implementation details
- Keep tests independent and isolated
- Use realistic test data

**Unit Tests:**
- Test component behavior, not implementation
- Mock external dependencies
- Use descriptive test names
- Group related tests with `describe` blocks
- Assert on user-visible behavior

**Test Maintenance:**
- Update tests when UI changes
- Remove obsolete tests
- Keep test data in sync with application
- Regular test performance review
- Monitor test flakiness and fix issues

## Known Issues

**Test Failures (Expected):**
- Some E2E tests fail due to mock data mismatches
- Page titles use generic "Voicebot Management Platform"  
- Missing Edit/Delete buttons on agent cards
- Placeholder content differs from test expectations

These failures indicate areas where the frontend implementation can be enhanced to match the test specifications.

## Future Enhancements

**Planned improvements:**
- API integration testing with Cloudflare Workers
- Visual regression testing with Playwright
- Performance testing with Lighthouse
- Accessibility testing with axe-core
- Component library testing with Storybook
- Load testing for conversation handling