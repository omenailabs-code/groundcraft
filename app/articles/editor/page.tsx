"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function ArticleEditorPage() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    featuredImage: "",
    tags: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value })
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, content: e.target.value })
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setFormData({ ...formData, featuredImage: url })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const res = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (!res.ok) {
      const err = await res.json()
      setError(err.error || "Failed to publish")
    } else {
      window.location.href = "/articles"
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Write an Article</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Title</label>
            <input
              value={formData.title}
              onChange={handleTitleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="Enter article title"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Featured Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
            />
            {formData.featuredImage && (
              <div className="mt-2">
                <Image src={formData.featuredImage} alt="Preview" width={400} height={200} className="rounded" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Tags (comma-separated)</label>
            <input
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="e.g., plumbing, home repair, DIY"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Content</label>
            <textarea
              value={formData.content}
              onChange={handleContentChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
              rows={20}
              placeholder="Write your article content..."
              required
            />
          </div>

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish Article"}
          </button>
        </form>
      </div>
    </div>
  )
}