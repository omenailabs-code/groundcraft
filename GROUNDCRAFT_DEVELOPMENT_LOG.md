# GroundCraft Development Log
**Project Manager:** Hermes Agent
**Lead Architect:** User

## Log Entries
- [Date] - Project initialized. Repository created at C:/Users/omena/projects/groundcraft.
- [Date] - Architecture defined. Tech stack selected: Next.js, Prisma, PostgreSQL, Cloudflare R2.
8|- [Date] - Initial documentation files created.
9|- [Date] - Database schema defined in prisma/schema.prisma and .env.example created.

## Decisions & Notes
11|- Decision: Next.js App Router chosen for better server-side performance and SEO.
12|- Decision: Cloudflare R2 selected for cost-effective, S3-compatible media storage.
13|- Decision: PostgreSQL chosen for relational data consistency.
|- [2026-12-12] - Completed Registration, Login, and Profile management pages with NextAuth and Prisma.
|- [2026-12-12] - Phase 4: Community Platform — Feed system complete. Created `/api/posts` API (GET with category filter, POST with auth+validation) and `/feed` page (category filter, post creation, post cards with user avatars/roles). Navigation updated with Feed and Profile links.
|- [2026-12-12] - Comments system complete. Added Comment model to Prisma schema with FK to Post and User. Migrated DB. Created `/api/posts/[id]/comments` route (GET/POST). Feed page now shows threaded comments per post with avatars, timestamps, and inline comment submission form (max 2000 chars). Posts API returns comments nested in each post.

