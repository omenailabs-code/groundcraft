import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

// Middleware: protect routes that require auth
export const middleware = async (request: Request) => {
  const session = await auth()
  const { pathname } = new URL(request.url)

  // Protected routes: profile, feed, quotes
  if (pathname.startsWith("/profile") && pathname !== "/profile") {
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  if (pathname === "/profile") {
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  if (pathname.startsWith("/api") && !pathname.startsWith("/api/posts") && !pathname.startsWith("/api/auth")) {
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
  }
}

export const runtime = "nodejs"
