"use client"

import { getServerSession } from "next-auth"
import { signIn } from "@/lib/auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { useState } from "react"

export async function getCurrentSession() {
  const session = await getServerSession(authOptions)
  if (session) {
    redirect("/")
  }
  return null
}

export default async function LoginPage() {
  const session = await getCurrentSession()

  const [error, setError] = useState<string | null>(null)

  async function handleLogin(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await signIn("credentials", { email, password })
    } catch (err) {
      setError("Invalid email or password")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <form action={handleLogin} className="flex flex-col gap-4 w-full max-w-md p-8 border border-amber rounded-lg">
        <h1 className="text-3xl font-bold text-amber">Login</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input name="email" type="email" placeholder="Email" className="p-2 border border-gray-700 rounded" required />
        <input name="password" type="password" placeholder="Password" className="p-2 border border-gray-700 rounded" required />
        <button type="submit" className="bg-amber p-2 rounded font-bold">Login</button>
      </form>
      <p className="mt-4 text-gray-400">
        Don't have an account? <a href="/register" className="text-amber underline">Register here</a>
      </p>
    </div>
  )
}
