import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/posts/[id]/comments
export async function GET(request: Request, context?: { params: Promise<{ id: string }> }) {
  const params = await context?.params
  if (!params?.id) {
    return NextResponse.json({ error: "Post ID required" }, { status: 400 })
  }

  const comments = await prisma.comment.findMany({
    where: { postId: params.id },
    include: { user: { select: { id: true, name: true, image: true } } },
    orderBy: { createdAt: "asc" },
  })

  return NextResponse.json(comments)
}

// POST /api/posts/[id]/comments
export async function POST(request: Request, context?: { params: Promise<{ id: string }> }) {
  const params = await context?.params
  if (!params?.id) {
    return NextResponse.json({ error: "Post ID required" }, { status: 400 })
  }

  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { content } = body

  if (!content || content.length === 0 || content.length > 2000) {
    return NextResponse.json({ error: "Content required (max 2000 chars)" }, { status: 400 })
  }

  const comment = await prisma.comment.create({
    data: {
      postId: params.id,
      userId: session.user.id,
      content,
    },
  })

  return NextResponse.json(comment, { status: 201 })
}
