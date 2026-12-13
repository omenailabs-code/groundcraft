"use client"

import { useState } from "react"

export default function SocialLoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function handleGoogleLogin() {
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      // Redirect to Google OAuth (replace with actual client_id)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      window.location.href = "/auth/google/callback"
    } catch {
      setError("Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-8 text-center">
          Continue with Google
        </h1>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 font-bold px-6 py-3 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          {loading ? "Signing in..." : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </>
          )}
        </button>

        <p className="text-gray-400 text-center mt-6">
          By continuing, you agree to our{" "}
          <a href="#" className="text-[#f59e0b]">Terms of Service</a> and{" "}
          <a href="#" className="text-[#f59e0b]">Privacy Policy</a>
        </p>

        <div className="mt-6 pt-6 border-t border-[#f59e0b]/30">
          <p className="text-gray-500 text-sm text-center">Or sign up with email:</p>
          <a
            href="/login"
            className="text-[#f59e0b] text-sm hover:underline"
          >
            Back to Email Login
          </a>
        </div>
      </div>
    </div>
  )
}