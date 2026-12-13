"use client"

import { useState, useEffect } from "react"
import { auth } from "@/lib/auth"
import Image from "next/image"

export default function QuotesPage() {
  const [businesses, setBusinesses] = useState<any[]>([])
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    businessId: "",
    description: "",
    timeframe: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"requests" | "my-quotes">("requests")
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [bizRes, quoteRes] = await Promise.all([
          fetch("/api/businesses"),
          fetch("/api/quotes"),
        ])
        if (bizRes.ok) {
          const data = await bizRes.json()
          setBusinesses(data)
        }
        if (quoteRes.ok) {
          const data = await quoteRes.json()
          setQuotes(data)
        }
      } catch {
        setError("Failed to load data")
      }
      setLoading(false)
    }
    loadData()
  }, [])

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    setSuccess(null)

    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      const newQuote = await res.json()
      setQuotes([newQuote, ...quotes])
      setShowForm(false)
      setFormData({ businessId: "", description: "", timeframe: "" })
      setSuccess("Quote request sent!")
    } else {
      const err = await res.json()
      setError(err.error || "Failed to send request")
    }
    setSubmitting(false)
  }

  async function handleStatus(quoteId: string, status: string) {
    const res = await fetch(`/api/quotes?id=${quoteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setQuotes((prev) =>
        prev.map((q) => (q.id === quoteId ? { ...q, status } : q))
      )
    } else {
      setError("Failed to update status")
    }
  }

  async function handleDelete(quoteId: string) {
    const res = await fetch(`/api/quotes?id=${quoteId}`, {
      method: "DELETE",
    })
    if (res.ok) {
      setQuotes((prev) => prev.filter((q) => q.id !== quoteId))
    } else {
      setError("Failed to delete quote")
    }
  }

  const filteredQuotes =
    activeTab === "requests" ? quotes.filter((q) => q.homeowner) : quotes.filter((q) => q.business)

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#f59e0b]">Quote Requests</h1>
          <button
            onClick={() => { setShowForm(!showForm); setSelectedBusiness(null) }}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
          >
            {showForm ? "Cancel" : "+ New Request"}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-[#f59e0b]/30">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-4 py-2 ${activeTab === "requests" ? "text-[#f59e0b] border-b-2 border-[#f59e0b]" : "text-gray-400"}`}
          >
            My Requests
          </button>
          <button
            onClick={() => setActiveTab("my-quotes")}
            className={`px-4 py-2 ${activeTab === "my-quotes" ? "text-[#f59e0b] border-b-2 border-[#f59e0b]" : "text-gray-400"}`}
          >
            My Quotes Received
          </button>
        </div>

        {/* New request form */}
        {showForm && (
          <form onSubmit={handleRequest} className="mb-8 p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-[#f59e0b] mb-4">Request a Quote</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Select Business</label>
                <select
                  value={formData.businessId}
                  onChange={(e) => setFormData({ ...formData, businessId: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                >
                  <option value="">-- Choose a business --</option>
                  {businesses.map((biz) => (
                    <option key={biz.id} value={biz.id}>{biz.name} ({biz.serviceAreas})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Description of Work</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                  rows={4}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Timeline</label>
                <input
                  value={formData.timeframe}
                  onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  placeholder="e.g. ASAP, within 2 weeks"
                />
              </div>
              {error && <p className="text-red-500">{error}</p>}
              {success && <p className="text-green-500">{success}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Request"}
              </button>
            </div>
          </form>
        )}

        {/* Loading */}
        {loading && <p className="text-[#f59e0b]">Loading...</p>}

        {/* Quote cards */}
        <div className="space-y-4">
          {filteredQuotes.map((quote) => (
            <div key={quote.id} className="border border-[#f59e0b]/30 rounded-lg p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {quote.business?.logoUrl || quote.business?.owner?.image ? (
                      <Image
                        src={quote.business?.logoUrl || quote.business?.owner?.image || ""}
                        alt={quote.business?.name || "Business"}
                        width={40}
                        height={40}
                        className="rounded"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#f59e0b]/30 flex items-center justify-center">
                        <span className="text-[#f59e0b] font-bold">{quote.business?.name?.charAt(0)?.toUpperCase() || "?"}</span>
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-white">{quote.business?.name || quote.homeowner?.name}</h3>
                  </div>
                  <p className="text-gray-300 mb-2 whitespace-pre-wrap">{quote.description}</p>
                  {quote.timeframe && <p className="text-gray-400 text-sm">{quote.timeframe}</p>}
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-bold ${
                    quote.status === "pending" ? "bg-yellow-500/20 text-yellow-500" :
                    quote.status === "approved" ? "bg-green-500/20 text-green-500" :
                    quote.status === "declined" ? "bg-red-500/20 text-red-500" :
                    "bg-gray-500/20 text-gray-400"
                  }`}>
                    {quote.status || "pending"}
                  </span>
                  {quote.homeowner && (
                    <div className="mt-2 space-x-1">
                      <button
                        onClick={() => handleStatus(quote.id, "approved")}
                        className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded hover:bg-green-500/30"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatus(quote.id, "declined")}
                        className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded hover:bg-red-500/30"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                  {quote.homeowner && (
                    <button
                      onClick={() => handleDelete(quote.id)}
                      className="text-xs text-red-500 mt-1 hover:text-red-400"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {!loading && filteredQuotes.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              <p className="text-lg mb-2">No {activeTab === "requests" ? "requests" : "quotes"} yet</p>
              <p>{activeTab === "requests" ? "Send a quote request to a business!" : "No quote requests from homeowners yet."}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
