# GroundCraft Platform

## ✅ Deployment Status: Ready to Deploy

Your repository is configured for **Cloudflare Workers** deployment!

### 📦 What's Been Done

1. ✅ **Code pushed to GitHub** - All project files committed
2. ✅ **GitHub Actions workflow created** - Auto-deploys on push to `master`
3. ✅ **Manual trigger added** - Can manually run deployment anytime
4. ✅ **Environment variables documented** - See `.env.example`

### 🚀 Deploy Now (3 Steps)

#### Step 1: Add GitHub Secrets

Go to your repository settings:
1. Open **https://github.com/omenailabs-code/groundcraft**
2. Go to **Settings > Secrets and variables > Actions**
3. Click **New repository secret**
4. Add each secret:

| Secret Name | Value | Where to get |
|-------------|-------|--------------|
| `DATABASE_URL` | Your Supabase connection string | From Supabase dashboard |
| `NEXTAUTH_SECRET` | Random hex string (64+ chars) | Run: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |
| `NEXTAUTH_URL` | `https://your-project.workers.dev` | Will be set after first deploy |
| `GOOGLE_CLIENT_ID` | From Google Cloud Console | See Google OAuth setup below |
| `GOOGLE_CLIENT_SECRET` | From Google Cloud Console | See Google OAuth setup below |
| `GOOGLE_REDIRECT_URI` | `https://your-project.workers.dev/auth/google` | Will be set after first deploy |
| `CLOUDFLARE_API_TOKEN` | Your Cloudflare API token | From Cloudflare dashboard |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID | From Cloudflare dashboard |
| `CLOUDFLARE_WORKSPACE_ID` | Your Cloudflare Pages workspace ID | From Cloudflare dashboard |

#### Step 2: Get Cloudflare Credentials

1. Go to **Cloudflare Dashboard > API Tokens**
2. Create an API Token with these scopes:
   - Edit accounts
   - Edit Workers Edit pages Pages
3. Copy the token

4. Go to **Cloudflare Dashboard > Account > Workers Dashboard > Account > Pages Pages**
5. Look at the URLs:
   - **Account ID**: URL in address bar or in pages list
   - **Workers ID**: Click any project → Workers ID

#### Step 3: Deploy

After adding all secrets, go to **Settings > Actions** and click **"Run workflow"** to manually trigger the first deployment.

### 🔄 Future Deployments

After the first deployment:
- **Auto-deploy**: Every push to `master` branch automatically deploys
- **Manual deploy**: Click "Run workflow" in Actions tab anytime
- **Preview URLs**: Each deploy gets a new URL like `https://your-project-dev.workers.dev`

### ⚙️ Required GitHub Actions Secrets

Once deployed, update these secrets:
- `NEXTAUTH_URL` = `https://your-project.workers.dev`
- `GOOGLE_REDIRECT_URI` = `https://your-project.workers.dev/auth/google`

### 📖 Full Documentation

See **DEPLOY.md** for detailed deployment instructions and troubleshooting.

### 🆘 Troubleshooting

**Build fails?**
- Check all environment variables are set correctly
- Run `npm run build` locally first to catch errors

**Authentication issues?**
- Verify `DATABASE_URL` is correct
- Check Supabase is running
- Ensure database has users table

**Cloudflare API errors?**
- Verify API token has correct scopes
- Check account ID and workspace ID are correct

### 📝 Next Steps

1. Add GitHub secrets (Step 1 above)
2. Get Cloudflare credentials (Step 2 above)
3. Run first deployment
4. Update redirect URIs
5. Enable auto-deploy

---

**Repository**: https://github.com/omenailabs-code/groundcraft
**Branch**: master
**Status**: Ready for deployment
