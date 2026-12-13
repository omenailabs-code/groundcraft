import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const tag = searchParams.get("tag")
  const author = searchParams.get("author")

  const where: any = {}

  if (tag) {
    // Tags are stored as a comma-separated string
    where.tags = { contains: tag }
  }

  if (author) {
    where.authorId = author
  }

  const articles = await prisma.article.findMany({
    where,
    include: {
      author: { select: { id: true, name: true, image: true } },
    },
    orderBy: { publicationDate: "desc" },
  })

  return NextResponse.json(articles)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { title, content, featuredImage, tags } = body

  if (!title) {
    return NextResponse.json({ error: "Missing title" }, { status: 400 })
  }

  const article = await prisma.article.create({
    data: {
      authorId: session.user.id,
      title,
      content: content ?? null,
      featuredImage: featuredImage ?? null,
      tags: tags ?? null,
    },
  })

  return NextResponse.json(article, { status: 201 })
}

export async function PATCH(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  const body = await request.json()

  const article = await prisma.article.findUnique({
    where: { id },
  })

  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 })

  // Only allow update if the authenticated user is the author
  if (article.authorId !== session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const updated = await prisma.article.update({
    where: { id },
    data: body,
  })

  return NextResponse.json(updated)
}

export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  const article = await prisma.article.findUnique({
    where: { id },
  })

  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (article.authorId !== session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await prisma.article.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
