import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/posts?category=xxx&limit=20
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const limit = parseInt(searchParams.get("limit") ?? "20")

  const where = category ? { category } : {}

  const posts = await prisma.post.findMany({
    where,
    take: limit,
    orderBy: [{ createdAt: "desc" }],
    include: { user: { select: { id: true, name: true, image: true, role: true } }, comments: { include: { user: { select: { id: true, name: true, image: true } } }, orderBy: [{ createdAt: "asc" }] } },
  })

  return NextResponse.json(posts)
}

// POST /api/posts
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { category, content, mediaUrls } = body

  // Basic validation
  if (!content || content.length === 0) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 })
  }

  const post = await prisma.post.create({
    data: {
      userId: session.user.id,
      category: category ?? "general",
      content,
      mediaUrls: mediaUrls ? JSON.stringify(mediaUrls) : null,
    },
    include: { comments: { include: { user: { select: { id: true, name: true, image: true } } } } },
  })

  return NextResponse.json(post, { status: 201 })
}
