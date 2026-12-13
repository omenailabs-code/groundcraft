import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const quoteSchema = z.object({
  businessId: z.string(),
  description: z.string().min(10),
  timeframe: z.string().optional(),
  images: z.any().optional(),
})

// GET /api/quotes — list quote requests for authenticated user (owner or business)
export async function GET(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")
  const userId = session.user.id

  // Get all quote requests where user is homeowner
  const where: any = { homeownerId: userId }
  if (status) where.status = status

  const homeownerQuotes = await prisma.quoteRequest.findMany({
    where,
    include: {
      business: { select: { id: true, name: true, serviceAreas: true, logoUrl: true } },
    },
  })

  // Get all quote requests where user owns the business
  const businessQuotes = await prisma.quoteRequest.findMany({
    where: {
      business: {
        ownerId: userId,
      },
      ...(status ? { status } : {}),
    },
    include: {
      homeowner: { select: { id: true, name: true, image: true } },
    },
  })

  const allQuotes = [...homeownerQuotes, ...businessQuotes]

  return NextResponse.json(allQuotes)
}

// POST /api/quotes — create a quote request
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const parsed = quoteSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.issues }, { status: 400 })
  }

  const { businessId, description, timeframe, images } = parsed.data

  const quote = await prisma.quoteRequest.create({
    data: {
      homeownerId: session.user.id,
      businessId,
      description,
      timeframe: timeframe ?? null,
      images: images ?? null,
    },
  })

  return NextResponse.json(quote, { status: 201 })
}

// PATCH /api/quotes/[id] — update status
export async function PATCH(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing quote id" }, { status: 400 })

  const body = await request.json()
  const parsed = z.object({ status: z.string() }).safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.issues }, { status: 400 })
  }

  // Check user has permission (homeowner or business owner)
  const existing = await prisma.quoteRequest.findUnique({
    where: { id },
    include: { homeowner: true, business: true },
  })
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const isHomeowner = existing.homeownerId === session.user.id
  const isBusinessOwner = existing.business.ownerId === session.user.id

  if (!isHomeowner && !isBusinessOwner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const updated = await prisma.quoteRequest.update({
    where: { id },
    data: { status: parsed.data.status },
  })

  return NextResponse.json(updated)
}

// DELETE /api/quotes/[id]
export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing quote id" }, { status: 400 })

  const existing = await prisma.quoteRequest.findUnique({
    where: { id },
  })
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })

  if (existing.homeownerId !== session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await prisma.quoteRequest.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
