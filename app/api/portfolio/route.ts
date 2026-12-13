import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ownerId = searchParams.get("owner")

  const where: any = {}

  if (ownerId) {
    where.ownerId = ownerId
  }

  const showcases = await prisma.projectShowcase.findMany({
    where,
    include: {
      owner: { select: { id: true, name: true, image: true } },
    },
    orderBy: { completionDate: "desc" },
  })

  return NextResponse.json(showcases)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { title, description, beforePhotos, afterPhotos, completionDate } = body

  if (!title) {
    return NextResponse.json({ error: "Missing title" }, { status: 400 })
  }

  const showcase = await prisma.projectShowcase.create({
    data: {
      ownerId: session.user.id,
      title,
      description: description ?? null,
      beforePhotos: beforePhotos ?? null,
      afterPhotos: afterPhotos ?? null,
      completionDate: completionDate ? new Date(completionDate) : null,
    },
  })

  return NextResponse.json(showcase, { status: 201 })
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

  const existing = await prisma.projectShowcase.findUnique({
    where: { id },
  })

  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (existing.ownerId !== session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const updated = await prisma.projectShowcase.update({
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

  const existing = await prisma.projectShowcase.findUnique({
    where: { id },
  })

  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (existing.ownerId !== session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await prisma.projectShowcase.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
