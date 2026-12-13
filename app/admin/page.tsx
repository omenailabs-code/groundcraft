"use client"

import { useState, useEffect } from "react"

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([])
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState<any>(null)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [usersRes, postsRes] = await Promise.all([
          fetch("/api/admin/users"),
          fetch("/api/admin/posts"),
        ])
        if (usersRes.ok) {
          const data = await usersRes.json()
          setUsers(data)
        }
        if (postsRes.ok) {
          const data = await postsRes.json()
          setPosts(data)
        }
      } catch {
        console.error("Failed to load admin data")
      }
      setLoading(false)
    }
    loadData()
  }, [])

  async function handleDeleteUser(userId: string) {
    const res = await fetch(`/api/admin/users/${userId}`, {
      method: "DELETE",
    })
    if (res.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== userId))
    } else {
      alert("Failed to delete user")
    }
  }

  async function handleDeletePost(postId: string) {
    const res = await fetch(`/api/admin/posts/${postId}`, {
      method: "DELETE",
    })
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== postId))
    } else {
      alert("Failed to delete post")
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Admin Panel</h1>

        {/* Loading */}
        {loading && <p className="text-[#f59e0b]">Loading...</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Users section */}
          <div className="p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">Users</h2>
            <div className="space-y-3">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 border border-[#f59e0b]/30 rounded"
                >
                  <div>
                    <p className="text-white font-medium">{user.name || user.email}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                  <div className="flex gap-2">
                    {user.role && (
                      <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded">
                        {user.role}
                      </span>
                    )}
                    {user.role && user.role !== "ADMIN" && (
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-500 text-sm hover:text-red-400"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {users.length === 0 && <p className="text-gray-400">No users</p>}
            </div>
          </div>

          {/* Posts section */}
          <div className="p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">Posts</h2>
            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="p-3 border border-[#f59e0b]/30 rounded"
                >
                  <p className="text-white text-sm mb-2">{post.content?.substring(0, 100)}...</p>
                  <p className="text-gray-400 text-xs">
                    {new Date(post.createdAt).toLocaleDateString()} • {post.likes || 0} likes
                  </p>
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="mt-2 text-red-500 text-sm hover:text-red-400"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {posts.length === 0 && <p className="text-gray-400">No posts</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
