import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const campaigns = await prisma.adCampaign.findMany({
    select: { id: true, type: true, content: true, advertiser: true },
  })
  return NextResponse.json(campaigns)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { advertiserId, type, content, startDate, endDate } = body

  if (!advertiserId || !type || !startDate || !endDate) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const campaign = await prisma.adCampaign.create({
    data: {
      advertiserId,
      type,
      content: content ?? null,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
    },
  })

  return NextResponse.json(campaign, { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  await prisma.adCampaign.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
