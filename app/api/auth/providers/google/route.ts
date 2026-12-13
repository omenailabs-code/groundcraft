import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { auth as authOptions } from "@/lib/auth"

export async function GET(request: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.redirect("/login")
  }

  // Redirect to OAuth provider
  // For Google OAuth, this would be something like:
  // return NextResponse.redirect(
  //   `https://accounts.google.com/o/oauth2/v2/auth?
  //    client_id=${process.env.GOOGLE_CLIENT_ID}&
  //    redirect_uri=${process.env.NEXTAUTH_URL}/auth/google&
  //    scope=openid email profile&
  //    response_type=code`
  // )

  // For now, redirect to home with user info
  return NextResponse.json({
    message: "OAuth flow would redirect here",
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
    },
  })
}
