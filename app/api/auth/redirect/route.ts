import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function GET(request: Request) {
  const session = await auth()

  const url = new URL(request.url)
  const searchParams = new URLSearchParams(url.search)
  const error = searchParams.get("error")

  if (error) {
    searchParams.delete("error")
    url.search = searchParams.toString()
    return NextResponse.redirect(url.toString())
  }

  // If already logged in, redirect to feed
  if (session) {
    return NextResponse.redirect("/feed")
  }

  return NextResponse.redirect(url.toString())
}
