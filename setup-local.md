# Local Development Setup

This guide walks through running the template locally with mock environment values. Use it to explore the scaffold without provisioning a real database or Stripe account.

## Quick Setup

### 1. Create Environment Files

**For the API (`apps/api/.env`):**
```bash
cp apps/api/env-template.txt apps/api/.env
```

**For the Web App (`apps/web/.env`):**
```bash
cp apps/web/env-template.txt apps/web/.env
```

### 2. Install Dependencies (if not already done)
```bash
npm install
```

### 3. Start the Development Servers
```bash
npm run dev
```

This will start:
- **Web App**: http://localhost:3000
- **API Server**: http://localhost:3001
- **API Documentation**: http://localhost:3001/docs

## What's Working

✅ **Web Application**: Fully functional with mock data
✅ **API Server**: Running with mock endpoints
✅ **API Documentation**: Available at `/docs`
✅ **Health Check**: Available at `/health`

## Mock Data

The API will return mock data for these endpoints:
- `GET /api/subscriptions` - Returns mock subscription data
- `GET /api/users` - Returns mock user data
- `GET /health` - Health check endpoint

## What's Not Working (Expected)

❌ **Database Operations**: No real database connection
❌ **Stripe Integration**: Fake keys won't work with real payments
❌ **Email Services**: Fake Resend API key
❌ **Authentication**: Basic setup only

## Next Steps

When you're ready to add real functionality:

1. **Set up PostgreSQL database**
2. **Get real Stripe API keys**
3. **Configure email service (Resend)**
4. **Update environment variables with real values**
5. **Run database migrations**: `npm run db:push`

## Troubleshooting

If you see database connection errors, that's expected - the API will fall back to mock data.

If the servers don't start, check that:
- Ports 3000 and 3001 are available
- All dependencies are installed
- Environment files are created correctly
