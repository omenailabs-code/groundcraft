import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const products = await prisma.affiliateProduct.findMany({
    orderBy: { id: "asc" },
  })
  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { productName, price, affiliateLink, disclosure } = body

  if (!productName || !affiliateLink) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const product = await prisma.affiliateProduct.create({
    data: {
      productName,
      price: price ?? 0,
      affiliateLink,
      disclosure: disclosure ?? null,
    },
  })

  return NextResponse.json(product, { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  await prisma.affiliateProduct.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
