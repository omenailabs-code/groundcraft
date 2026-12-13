"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface Comment {
  id: string
  postId: string
  content: string
  createdAt: string
  user?: { id: string; name: string | null; image: string | null }
}

interface Post {
  id: string
  userId: string
  category: string | null
  content: string | null
  mediaUrls: string | null
  likes: number
  comments: Comment[]
  user?: { id: string; name: string | null; image: string | null; role: string }
  createdAt?: string
}

export default function FeedPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [newContent, setNewContent] = useState("")
  const [newCategory, setNewCategory] = useState("general")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string | null; image: string | null } | null>(null)

  const fetchPosts = useCallback(async (cat?: string) => {
    setLoading(true)
    setError(null)
    try {
      const url = cat ? `/api/posts?category=${cat}&limit=20` : "/api/posts?limit=20"
      const res = await fetch(url)
      if (!res.ok) throw new Error("Failed to fetch posts")
      const data = await res.json()
      setPosts(data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [])

  const [commentText, setCommentText] = useState<string>("")
  const [commentLoading, setCommentLoading] = useState<string | null>(null)
  const [likedPosts, setLikedPosts] = useState<string[]>([])

  const handleLike = async (postId: string) => {
    if (!currentUser) return
    const isLiked = likedPosts.includes(postId)
    setLikedPosts(prev => isLiked ? prev.filter(p => p !== postId) : [...prev, postId])
    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method: isLiked ? "unlike" : "like" }),
      })
      if (res.ok) {
        const data = await res.json()
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: data.likes } : p))
      } else {
        setLikedPosts(prev => isLiked ? prev.filter(p => p !== postId) : [...prev, postId])
      }
    } catch {
      setLikedPosts(prev => isLiked ? prev.filter(p => p !== postId) : [...prev, postId])
    }
  }

  const handleDeletePost = async (postId: string) => {
    if (!currentUser) return
    if (!window.confirm("Delete this post?")) return
    try {
      const res = await fetch(`/api/posts/${postId}`, { method: "DELETE" })
      if (res.ok) {
        setPosts(prev => prev.filter(p => p.id !== postId))
      }
    } catch {
      // silently fail
    }
  }

  const loadComments = async (postId: string) => {
    try {
      const res = await fetch(`/api/posts/${postId}/comments`)
      const comments = await res.json()
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments } : p))
    } catch {
      // silently fail
    }
  }

  const handleCommentSubmit = async (postId: string) => {
    if (!commentText.trim() || !currentUser) return
    setCommentLoading(postId)
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: commentText }),
      })
      if (!res.ok) {
        const err = await res.json()
        setError(err.error || "Failed to comment")
        setCommentLoading(null)
        setCommentText("")
        return
      }
      const comment = await res.json()
      setPosts(prev => prev.map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      ))
      setCommentText("")
      setCommentLoading(null)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error")
      setCommentLoading(null)
    }
  }

  useEffect(() => {
    fetchPosts()

    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/session")
        const data = await res.json()
        if (data?.user) {
          setCurrentUser({ id: data.user.id, name: data.user.name, image: data.user.image })
        } else {
          setCurrentUser(null)
        }
      } catch {
        setCurrentUser(null)
      }
    }
    checkAuth()
  }, [fetchPosts])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newContent.trim() || !currentUser) return
    setSubmitting(true)
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: newCategory, content: newContent }),
      })
      if (!res.ok) {
        const err = await res.json()
        setError(err.error || "Failed to post")
        setSubmitting(false)
        return
      }
      const post = await res.json()
      setPosts([post, ...posts])
      setNewContent("")
      setSubmitting(false)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error")
      setSubmitting(false)
    }
  }

  const categories = ["all", "general", "gardening", "landscape-design", "plant-care", "hardscaping"]

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Community Feed</h1>

        {/* Navigation */}
        <nav className="mb-6 flex gap-4 text-sm">
          <button onClick={() => router.push("/")} className="text-[#f59e0b] hover:underline">Home</button>
          <button onClick={() => router.push("/profile")} className="text-[#f59e0b] hover:underline">Profile</button>
          <span className="text-white font-semibold">Feed</span>
        </nav>

        {/* Auth check */}
        {!currentUser ? (
          <div className="mb-8 p-4 border border-[#f59e0b]/30 rounded-lg">
            <p className="text-white">Please <button onClick={() => router.push("/login")} className="text-[#f59e0b] underline">sign in</button> to post.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mb-8 space-y-3">
            <div className="flex gap-2">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="bg-[#0a192f] border border-[#f59e0b]/50 text-[#f59e0b] rounded px-2 py-2 text-sm focus:outline-none focus:border-[#f59e0b]"
              >
                {categories.filter(c => c !== "all").map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder={`What would you like to share? (${newCategory} category)`}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#f59e0b] resize-none"
              rows={3}
              disabled={submitting}
            />
            <button
              type="submit"
              disabled={submitting || !newContent.trim()}
              className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
            >
              {submitting ? "Posting..." : "Post"}
            </button>
          </form>
        )}

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategoryFilter(cat); fetchPosts(cat === "all" ? undefined : cat) }}
              className={`px-3 py-1 rounded text-sm transition ${categoryFilter === cat ? "bg-[#f59e0b] text-[#0a192f] font-bold" : "bg-transparent border border-[#f59e0b]/50 text-[#f59e0b] hover:bg-[#f59e0b]/20"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded text-red-200">{error}</div>}

        {/* Loading */}
        {loading && <div className="text-center text-[#f59e0b]">Loading posts...</div>}

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post) => (
            <article key={post.id} className="border border-[#f59e0b]/30 rounded-lg p-4">
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-3">
                {post.user?.image ? (
                  <Image
                    src={post.user.image}
                    alt={post.user.name || "User"}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#f59e0b]/30 flex items-center justify-center">
                    <span className="text-[#f59e0b] font-bold text-sm">{post.user?.name?.charAt(0)?.toUpperCase() || "U"}</span>
                  </div>
                )}
                <div className="flex-1">
                  <span className="text-white font-semibold">{post.user?.name || "Anonymous"}</span>
                  {post.user?.role && <span className="text-[#f59e0b]/70 text-xs ml-2">({post.user.role.toLowerCase()})</span>}
                </div>
                {post.category && (
                  <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded">{post.category}</span>
                )}
              </div>

              {/* Content */}
              <div className="text-gray-200 whitespace-pre-wrap mb-3">{post.content}</div>

              {/* Media */}
              {post.mediaUrls && (
                <div className="mb-3">
                  {(() => {
                    try {
                      const urls: string[] = JSON.parse(post.mediaUrls)
                      return urls.map((url, i) => (
                        <Image key={i} src={url} alt={`Post media ${i}`} width={400} height={300} className="rounded mb-2 max-w-full" />
                      ))
                    } catch {
                      return null
                    }
                  })()}
                </div>
              )}

              {/* Footer stats */}
              <div className="text-xs text-gray-400 flex gap-4 items-center">
                <button onClick={() => handleLike(post.id)} className="flex items-center gap-1 hover:text-[#f59e0b]">
                  <span className={likedPosts.includes(post.id) ? "text-[#f59e0b]" : ""}>{post.likes} ♥</span>
                </button>
                <span>{post.comments?.length || 0} comments</span>
                {post.createdAt && <span>{new Date(post.createdAt).toLocaleDateString()}</span>}
                {currentUser && post.userId === currentUser.id && (
                  <button onClick={() => handleDeletePost(post.id)} className="text-red-500 hover:text-red-400 ml-auto">Delete</button>
                )}
              </div>

              {/* Comments */}
              {post.comments?.length ? (
                <div className="border-t border-[#f59e0b]/20 pt-3 mb-3 space-y-2">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-2">
                      {comment.user?.image ? (
                        <Image
                          src={comment.user.image}
                          alt={comment.user.name || "User"}
                          width={24}
                          height={24}
                          className="rounded-full mt-1"
                        />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-[#f59e0b]/20 flex items-center justify-center mt-1">
                          <span className="text-[#f59e0b] text-xs">{comment.user?.name?.charAt(0)?.toUpperCase() || "U"}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-[#f59e0b] text-sm font-semibold">{comment.user?.name || "Anonymous"}</span>
                        <span className="text-gray-300 text-sm ml-2">{comment.content}</span>
                        <div className="text-[10px] text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-500 mb-3">No comments yet.</div>
              )}

              {/* Comment input */}
              {currentUser && (
                <form
                  onSubmit={(e) => { e.preventDefault(); handleCommentSubmit(post.id) }}
                  className="flex gap-2"
                >
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    disabled={commentLoading === post.id}
                    className="flex-1 bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#f59e0b]"
                    maxLength={2000}
                  />
                  <button
                    type="submit"
                    disabled={commentLoading === post.id || !commentText.trim()}
                    className="bg-[#f59e0b]/80 text-[#0a192f] text-sm px-3 py-2 rounded hover:bg-[#f59e0b] disabled:opacity-50"
                  >
                    {commentLoading === post.id ? "..." : "Reply"}
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>

        {!loading && posts.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg mb-2">No posts yet</p>
            <p>Be the first to share something with the community!</p>
          </div>
        )}
      </div>
    </div>
  )
}
