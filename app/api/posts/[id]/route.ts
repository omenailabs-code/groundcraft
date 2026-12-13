import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/posts/[id] — fetch a single post with comments
export async function GET(request: Request, context?: { params: Promise<{ id: string }> }) {
  const params = await context?.params
  if (!params?.id) {
    return NextResponse.json({ error: "Post ID required" }, { status: 400 })
  }

  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { user: { select: { id: true, name: true, image: true, role: true } }, comments: { include: { user: { select: { id: true, name: true, image: true } } }, orderBy: { createdAt: "asc" } } },
  })

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 })
  }

  return NextResponse.json(post)
}

// PATCH /api/posts/[id]/like
export async function PATCH(request: Request, context?: { params: Promise<{ id: string }> }) {
  const params = await context?.params
  if (!params?.id) {
    return NextResponse.json({ error: "Post ID required" }, { status: 400 })
  }

  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { method } = await request.json()

  if (method === "like") {
    const post = await prisma.post.update({
      where: { id: params.id },
      data: { likes: { increment: 1 } },
    })
    return NextResponse.json({ ...post, likedByUserId: session.user.id })
  }

  if (method === "unlike") {
    const post = await prisma.post.update({
      where: { id: params.id },
      data: { likes: { decrement: 1 } },
    })
    return NextResponse.json({ ...post, likedByUserId: null })
  }

  return NextResponse.json({ error: "Invalid method" }, { status: 400 })
}

// DELETE /api/posts/[id]
export async function DELETE(request: Request, context?: { params: Promise<{ id: string }> }) {
  const params = await context?.params
  if (!params?.id) {
    return NextResponse.json({ error: "Post ID required" }, { status: 400 })
  }

  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const post = await prisma.post.findUnique({ where: { id: params.id } })
  if (!post || post.userId !== session.user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  await prisma.post.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
