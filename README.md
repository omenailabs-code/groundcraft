# GroundCraft Platform

A Next.js 14 platform connecting homeowners with local tradespeople for home repairs, landscaping, and DIY projects.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma** + **Supabase PostgreSQL**
- **NextAuth.js** (Authentication)
- **Cloudflare Pages** (Hosting)

## Quick Start

### Prerequisites

- Node.js 18+
- Supabase account with PostgreSQL database
- Cloudflare Pages account

### Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd groundcraft
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your Supabase connection string and other credentials.

4. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

6. Open http://localhost:3000

## Build for Production

```bash
npm run build
npm run start
```

## Deploy to Cloudflare Pages

### Option 1: Cloudflare Pages Dashboard

1. Create a new project at [Cloudflare Pages](https://pages.cloudflare.com/)
2. Connect your GitHub repository
3. Configure build settings:
   - **Build command**: `next build`
   - **Build output directory**: `.next`
   - **Environment variables**: Import from `.env.example`

### Option 2: Automatic CI/CD

The repository includes a GitHub Actions workflow that automatically deploys on main branch pushes.

Required secrets in your GitHub repository settings:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI`
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_WORKSPACE_ID`

### Option 3: Deploy Script

```bash
npm run deploy:cf
```

## Environment Variables

See `.env.example` for all available variables:

- **DATABASE_URL**: Supabase PostgreSQL connection
- **NEXTAUTH_SECRET**: Random string for session signing
- **NEXTAUTH_URL**: Application URL (http://localhost:3000 or https://...)
- **GOOGLE_CLIENT_ID/SECRET**: Google OAuth credentials
- **S3_***: Cloudflare R2 storage credentials
- **STRIPE_***: Stripe payment integration

## Features

- ✅ User authentication (Email + OAuth)
- ✅ Public feed with posts, likes, comments
- ✅ Business directory with registration
- ✅ Quote request system
- ✅ Project showcases
- ✅ Articles/blog system
- ✅ Digital products
- ✅ Affiliate products
- ✅ Subscription management
- ✅ Ad campaigns
- ✅ Admin dashboard
- ✅ SEO optimization

## Development

```bash
# Run TypeScript compiler
npm run lint

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Database Schema

See `prisma/schema.prisma` for the complete schema.

## License

MIT
