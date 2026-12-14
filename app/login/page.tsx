"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget)
    const res = await signIn("credentials", {
      email: form.get("email") as string,
      password: form.get("password") as string,
      redirect: false,
    })
    setLoading(false)
    if (res?.error) {
      setError("Invalid email or password")
    } else {
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-md p-8 border border-amber rounded-lg">
        <h1 className="text-3xl font-bold text-amber">Login</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input name="email" type="email" placeholder="Email" className="p-2 border border-gray-700 rounded" required />
        <input name="password" type="password" placeholder="Password" className="p-2 border border-gray-700 rounded" required />
        <button type="submit" disabled={loading} className="bg-amber p-2 rounded font-bold">
          {loading ? "Signing in..." : "Login"}
        </button>
        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="p-2 rounded font-bold border border-amber text-amber"
        >
          Continue with Google
        </button>
      </form>
      <p className="mt-4 text-gray-400">
        Don&apos;t have an account? <a href="/register" className="text-amber underline">Register here</a>
      </p>
    </div>
  )
}
