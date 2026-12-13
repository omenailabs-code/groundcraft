# Cloudflare Pages Configuration

## Manual Deployment via Dashboard

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)

2. Create a new project and connect your GitHub repository

3. Configure build settings:
   - **Build command**: `next build`
   - **Build output directory**: `.next`
   - **Environment variables**: Import from `.env.example` or manually add:
     - `DATABASE_URL`
     - `NEXTAUTH_SECRET`
     - `NEXTAUTH_URL`
     - `GOOGLE_CLIENT_ID`
     - `GOOGLE_CLIENT_SECRET`
     - `GOOGLE_REDIRECT_URI`
     - `S3_REGION`
     - `S3_ENDPOINT`
     - `S3_ACCESS_KEY_ID`
     - `S3_SECRET_ACCESS_KEY`
     - `S3_BUCKET_NAME`
     - `STRIPE_SECRET_KEY`
     - `STRIPE_WEBHOOK_SECRET`
     - `STRIPE_PRICE_ID_BASIC`
     - `STRIPE_PRICE_ID_PREMIUM`

4. Deploy!

## Automatic Deployment via GitHub Actions

The repository includes a `.github/workflows/deploy.yml` file that automatically deploys on main branch pushes.

Requirements:
- Enable GitHub Actions in repository settings
- Add required secrets in repository settings:
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `NEXTAUTH_URL`
  - `GOOGLE_CLIENT_ID`
  - `GOOGLE_CLIENT_SECRET`
  - `GOOGLE_REDIRECT_URI`
  - `CLOUDFLARE_API_TOKEN`
  - `CLOUDFLARE_ACCOUNT_ID`
  - `CLOUDFLARE_WORKSPACE_ID`

## Using the Deploy Script

```bash
# Install Cloudflare CLI
npm install -g cloudfla

# Login to Cloudflare
cloudfla login

# Deploy using the script
cd C:/Users/omena/projects/groundcraft
node scripts/deploy.js deploy

# Create a preview URL
node scripts/deploy.js preview

# Clean build artifacts
node scripts/deploy.js clean
```

## Verification

After deployment, verify:
1. Homepage loads correctly
2. Authentication works (login/register pages)
3. Feed page loads with posts
4. Database connection is working (check for errors in logs)
5. All API routes are accessible
6. Static assets are served correctly

## Troubleshooting

### Build Fails
- Check environment variables are set correctly
- Verify database connection string
- Run `npm run build` locally first to catch errors

### Authentication Issues
- Ensure `NEXTAUTH_SECRET` is a random string (use `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`)
- Verify database has users table

### Database Connection Fails
- Check `DATABASE_URL` is correct
- Ensure Supabase/PostgreSQL service is running
- Verify network access to database
