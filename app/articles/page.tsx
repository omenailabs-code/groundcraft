"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function ArticlesPage() {
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedArticle, setSelectedArticle] = useState<any>(null)
  const [tagFilter, setTagFilter] = useState("")
  const [search, setSearch] = useState("")
  const [searching, setSearching] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    featuredImage: "",
    tags: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadArticles()
  }, [])

  async function loadArticles() {
    setLoading(true)
    try {
      const res = await fetch("/api/articles")
      if (res.ok) {
        const data = await res.json()
        setArticles(data)
      }
    } catch {
      setError("Failed to load articles")
    }
    setLoading(false)
  }

  async function handleSearch() {
    setSearching(true)
    try {
      const res = await fetch(`/api/articles?tag=${tagFilter}`)
      if (res.ok) {
        const data = await res.json()
        if (search) {
          const filtered = data.filter((a: any) =>
            a.title?.toLowerCase().includes(search.toLowerCase())
          )
          setArticles(filtered)
        } else {
          setArticles(data)
        }
      }
    } catch {
      setError("Search failed")
    }
    setSearching(false)
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const res = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      const newArticle = await res.json()
      setArticles([newArticle, ...articles])
      setShowForm(false)
      setFormData({ title: "", content: "", featuredImage: "", tags: "" })
    } else {
      const err = await res.json()
      setError(err.error || "Failed to create article")
    }
    setSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#f59e0b]">Articles</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
          >
            {showForm ? "Cancel" : "+ New Article"}
          </button>
        </div>

        {/* Search & tag filter */}
        <div className="flex gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="flex-1 bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
          />
          <input
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            placeholder="Filter by tag..."
            className="flex-1 bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
          />
          <button
            onClick={handleSearch}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
          >
            Search
          </button>
        </div>

        {/* Create form */}
        {showForm && (
          <form onSubmit={handleCreate} className="mb-8 p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-[#f59e0b] mb-4">Write a New Article</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Title</label>
                <input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                  rows={8}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Featured Image URL</label>
                <input
                  value={formData.featuredImage}
                  onChange={(e) => setFormData({ ...formData, featuredImage: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Tags (comma-separated)</label>
                <input
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                />
              </div>
              {error && <p className="text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
              >
                {submitting ? "Publishing..." : "Publish Article"}
              </button>
            </div>
          </form>
        )}

        {/* Loading */}
        {loading && <p className="text-[#f59e0b]">Loading articles...</p>}

        {/* Article cards */}
        <div className="space-y-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="border border-[#f59e0b]/30 rounded-lg overflow-hidden cursor-pointer hover:border-[#f59e0b]"
              onClick={() => setSelectedArticle(article)}
            >
              {article.featuredImage && (
                <Image
                  src={article.featuredImage}
                  alt={article.title}
                  width={800}
                  height={400}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <h2 className="text-xl font-bold text-white mb-2">{article.title}</h2>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    {article.author?.image ? (
                      <Image
                        src={article.author.image}
                        alt={article.author.name || "Author"}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#f59e0b]/30 flex items-center justify-center">
                        <span className="text-[#f59e0b] text-xs">{article.author?.name?.charAt(0)?.toUpperCase() || "?"}</span>
                      </div>
                    )}
                    <span>{article.author?.name || "Unknown"}</span>
                  </div>
                  <span>{new Date(article.publicationDate).toLocaleDateString()}</span>
                </div>
                {article.tags && (
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {article.tags.split(",").map((tag: string) => (
                      <span key={tag} className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {!loading && articles.length === 0 && (
            <div className="text-center text-gray-400 py-16">
              <p className="text-lg mb-2">No articles found</p>
              <p>Create your first article!</p>
            </div>
          )}
        </div>

        {/* Article detail modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelectedArticle(null)}>
            <div
              className="bg-[#0a192f] border border-[#f59e0b]/50 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#f59e0b]"
              >
                ✕
              </button>
              {selectedArticle.featuredImage && (
                <Image
                  src={selectedArticle.featuredImage}
                  alt={selectedArticle.title}
                  width={800}
                  height={400}
                  className="w-full rounded-lg mb-4"
                />
              )}
              <h2 className="text-2xl font-bold text-white mb-4">{selectedArticle.title}</h2>
              <p className="text-gray-300 mb-4 whitespace-pre-wrap">{selectedArticle.content}</p>
              {selectedArticle.tags && (
                <div className="flex gap-2 flex-wrap">
                  {selectedArticle.tags.split(",").map((tag: string) => (
                    <span key={tag} className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
