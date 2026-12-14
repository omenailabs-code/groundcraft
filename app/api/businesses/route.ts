import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const businessSchema = z.object({
  name: z.string().min(2),
  serviceAreas: z.string().min(2),
  description: z.string().optional(),
})

// GET /api/businesses — list all businesses
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const serviceAreas = searchParams.get("serviceAreas")
  const name = searchParams.get("name")

  const where: any = {}

  if (serviceAreas) {
    where.serviceAreas = { contains: serviceAreas }
  }

  if (name) {
    where.name = { contains: name }
  }

  const businesses = await prisma.business.findMany({
    where,
    include: {
      owner: { select: { id: true, name: true, image: true } },
      quoteRequests: { take: 1 },
    },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(businesses)
}

// POST /api/businesses — register a business
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const parsed = businessSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.issues }, { status: 400 })
  }

  const { name, serviceAreas, description } = parsed.data

  const business = await prisma.business.create({
    data: {
      userId: session.user.id,
      ownerId: session.user.id,
      name,
      serviceAreas,
      description: description ?? null,
    },
  })

  return NextResponse.json(business, { status: 201 })
}
