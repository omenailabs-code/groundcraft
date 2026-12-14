import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

function createClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1 })
  return new PrismaClient({ adapter })
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

// Cloudflare Workers cannot share a DB connection between requests, so a fresh
// client is created per use there. Locally / on Node a single client is reused.
const isWorkers =
  typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers"

export const prisma: PrismaClient = isWorkers
  ? (new Proxy({} as PrismaClient, {
      get(_t, prop) {
        return (createClient() as any)[prop]
      },
    }) as PrismaClient)
  : (globalForPrisma.prisma ??= createClient())
