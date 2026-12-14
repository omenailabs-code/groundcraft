"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function BusinessDetailPage() {
  const [business, setBusiness] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showPortfolio, setShowPortfolio] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    async function loadBusiness() {
      setLoading(true)
      try {
        const res = await fetch(`/api/businesses?id=${business?.id}`)
        if (res.ok) {
          const data = await res.json()
          setBusiness(data)
        }
      } catch {
        console.error("Failed to load business")
      }
      setLoading(false)
    }
    if (business?.id) loadBusiness()
  }, [business?.id])

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault()
    setUploading(true)
    
    const formData = new FormData()
    const file = (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>('input[type="file"]')?.files?.[0]
    formData.append("file", file!)
    formData.append("folder", "portfolio")
    formData.append("type", "image")

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      alert("Upload successful!")
    } catch {
      alert("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  if (!business) return <p className="text-[#f59e0b]">Loading...</p>

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-2">{business.name}</h1>
        <p className="text-[#f59e0b]/70 mb-6">{business.serviceAreas}</p>

        {business.description && <p className="text-gray-300 mb-6">{business.description}</p>}

        {/* Business info */}
        <div className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f] mb-6">
          <div className="space-y-2 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f59e0b] rounded-full"></span>
              <span>Owner: {business.owner?.name || "N/A"}</span>
            </div>
            {business.email && (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#f59e0b] rounded-full"></span>
                <span>Email: {business.email}</span>
              </div>
            )}
            {business.phone && (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#f59e0b] rounded-full"></span>
                <span>Phone: {business.phone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Quote requests */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Quote Requests</h2>
          <div className="space-y-3">
            {business.quoteRequests?.map((quote: any) => (
              <div key={quote.id} className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-3 py-1 rounded text-xs font-bold ${
                    quote.status === "pending" ? "bg-yellow-500/20 text-yellow-500" :
                    quote.status === "approved" ? "bg-green-500/20 text-green-500" :
                    "bg-red-500/20 text-red-500"
                  }`}>{quote.status || "pending"}</span>
                  <span className="text-gray-400 text-sm">{new Date(quote.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-300 mb-2 whitespace-pre-wrap">{quote.description}</p>
                {quote.timeframe && <p className="text-gray-400 text-sm">{quote.timeframe}</p>}
                {quote.images && quote.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {quote.images.map((img: any, i: number) => (
                      <img key={i} src={img} alt="Quote image" className="rounded" />
                    ))}
                  </div>
                )}
              </div>
            ))}
            {!business.quoteRequests?.length && <p className="text-gray-400">No quote requests yet</p>}
          </div>
        </div>

        {/* Portfolio upload */}
        <div className="p-6 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
          <h2 className="text-xl font-bold text-white mb-4">Upload Portfolio</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Select Before/After Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    const url = URL.createObjectURL(file)
                    alert(`File selected: ${file.name}`)
                  }
                }}
                className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
            {uploading && <p className="text-gray-400">Uploading...</p>}
            <button
              type="submit"
              disabled={uploading}
              className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Photo"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}