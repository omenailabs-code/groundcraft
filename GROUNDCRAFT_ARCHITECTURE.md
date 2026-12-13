# GroundCraft Architecture
**Platform Goal:** Where Horticulture Meets Craftsmanship.

## Tech Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Lucide React.
- **Backend:** Next.js Server Actions / API Routes.
- **Database:** PostgreSQL (Prisma).
- **Auth:** NextAuth.js.
- **Storage:** Cloudflare R2.
- **AI:** Gemini/OpenAI integration.

## System Overview
- **GroundCraft Media:** Content hub, AI presenter, educational articles.
- **GroundCraft Community:** User profiles, posts, photo/video feeds, Q&A.
- **GroundCraft Business:** Business directory, portfolios, quote requests, lead gen.

## Data Flow
1. **User/Business Interaction:** Authenticated via NextAuth.
2. **Content Management:** Managed via Next.js Server Actions.
3. **Data Persistence:** Prisma ORM to PostgreSQL.
4. **Media Handling:** Uploaded to Cloudflare R2; served via CDN.
