import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const subscriptions = await prisma.subscription.findMany({
    include: { user: true },
  })
  return NextResponse.json(subscriptions)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { userId, planType, status, renewalDate } = body

  if (!userId || !planType || !status || !renewalDate) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const subscription = await prisma.subscription.create({
    data: {
      userId,
      planType,
      status,
      renewalDate: new Date(renewalDate),
    },
  })

  return NextResponse.json(subscription, { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  await prisma.subscription.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
