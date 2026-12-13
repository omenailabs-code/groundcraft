"use client"

import { useState, useEffect } from "react"

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      setLoading(true)
      try {
        const res = await fetch("/api/admin/stats")
        if (res.ok) {
          const data = await res.json()
          setStats(data)
        }
      } catch {
        console.error("Failed to load stats")
      }
      setLoading(false)
    }
    loadStats()
  }, [])

  if (loading) return <p className="text-[#f59e0b]">Loading...</p>

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Admin Dashboard</h1>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Total Users</p>
            <p className="text-2xl font-bold text-white">{stats?.totalUsers || 0}</p>
          </div>
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Total Posts</p>
            <p className="text-2xl font-bold text-white">{stats?.totalPosts || 0}</p>
          </div>
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Quote Requests</p>
            <p className="text-2xl font-bold text-white">{stats?.totalQuoteRequests || 0}</p>
          </div>
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Businesses</p>
            <p className="text-2xl font-bold text-white">{stats?.totalBusinesses || 0}</p>
          </div>
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Articles</p>
            <p className="text-2xl font-bold text-white">{stats?.totalArticles || 0}</p>
          </div>
          <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
            <p className="text-gray-400 text-sm">Recent Activity</p>
            <p className="text-2xl font-bold text-white">{stats?.recentPosts?.length || 0}</p>
          </div>
        </div>

        {/* Recent posts */}
        <div className="p-6 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f] mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Recent Posts</h2>
          <div className="space-y-3">
            {stats?.recentPosts?.map((post: any) => (
              <div key={post.id} className="flex items-center justify-between p-3 border border-[#f59e0b]/30 rounded">
                <div>
                  <p className="text-white">{post.content?.substring(0, 100)}...</p>
                  <p className="text-gray-400 text-sm">
                    {post.user?.name || "Unknown"} • {new Date(post.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs bg-green-500/20 text-green-500 px-3 py-1 rounded hover:bg-green-500/30">
                    Approve
                  </button>
                  <button className="text-xs bg-red-500/20 text-red-500 px-3 py-1 rounded hover:bg-red-500/30">
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {!stats?.recentPosts?.length && <p className="text-gray-400">No posts yet</p>}
          </div>
        </div>

        {/* Pending quote requests */}
        <div className="p-6 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
          <h2 className="text-xl font-bold text-white mb-4">Pending Quote Requests</h2>
          <div className="space-y-3">
            {stats?.pendingQuotes?.map((quote: any) => (
              <div key={quote.id} className="p-3 border border-[#f59e0b]/30 rounded">
                <p className="text-white font-medium">{quote.description?.substring(0, 100)}...</p>
                <div className="flex gap-4 mt-2 text-sm text-gray-400">
                  <span>Homeowner: {quote.homeowner?.name || "Unknown"}</span>
                  <span>Business: {quote.business?.name || "Unknown"}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="text-xs bg-green-500/20 text-green-500 px-3 py-1 rounded hover:bg-green-500/30">
                    Accept
                  </button>
                  <button className="text-xs bg-red-500/20 text-red-500 px-3 py-1 rounded hover:bg-red-500/30">
                    Decline
                  </button>
                </div>
              </div>
            ))}
            {!stats?.pendingQuotes?.length && <p className="text-gray-400">No pending quotes</p>}
          </div>
        </div>
      </div>
    </div>
  )
}