import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      image: true,
      role: true,
      profileData: true,
    }
  })

  if (!user) {
    return new NextResponse("User not found", { status: 404 })
  }

  return NextResponse.json(user)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  try {
    const body = await req.json()
    const { name, image, profileData } = body

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name,
        image,
        profileData,
      }
    })

    return NextResponse.json(updatedUser)
  } catch (error) {
    console.error(error)
    return new NextResponse("Error updating profile", { status: 500 })
  }
}
