import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const stats = {
    totalUsers: await prisma.user.count(),
    totalPosts: await prisma.post.count(),
    totalQuoteRequests: await prisma.quoteRequest.count(),
    totalBusinesses: await prisma.business.count(),
    totalArticles: await prisma.article.count(),
  }

  // Get recent posts
  const recentPosts = await prisma.post.findMany({
    include: { user: true },
    take: 5,
  })

  // Get pending quote requests
  const pendingQuotes = await prisma.quoteRequest.findMany({
    where: { status: "pending" },
    include: { homeowner: true, business: true },
    take: 10,
  })

  return NextResponse.json({ ...stats, recentPosts, pendingQuotes })
}
