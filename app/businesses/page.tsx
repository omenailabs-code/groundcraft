"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [serviceAreas, setServiceAreas] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    serviceAreas: "",
    description: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    async function loadBusinesses() {
      setLoading(true)
      try {
        const res = await fetch("/api/businesses")
        if (res.ok) {
          const data = await res.json()
          setBusinesses(data)
        }
      } catch {
        setError("Failed to load businesses")
      }
      setLoading(false)
    }
    loadBusinesses()
  }, [])

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.set("name", search)
      if (serviceAreas) params.set("serviceAreas", serviceAreas)
      const res = await fetch(`/api/businesses?${params}`)
      if (res.ok) {
        const data = await res.json()
        setBusinesses(data)
      }
    } catch {
      setError("Search failed")
    }
    setLoading(false)
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const res = await fetch("/api/businesses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      const newBusiness = await res.json()
      setBusinesses([newBusiness, ...businesses])
      setShowForm(false)
      setFormData({ name: "", serviceAreas: "", description: "" })
      alert("Business registered!")
    } else {
      const err = await res.json()
      setError(err.error || "Registration failed")
    }
    setSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#f59e0b]">Business Directory</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
          >
            {showForm ? "Cancel" : "+ Register Business"}
          </button>
        </div>

        {/* Registration form */}
        {showForm && (
          <form onSubmit={handleRegister} className="mb-8 p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-[#f59e0b] mb-4">Register a Business</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Business Name</label>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Service Area</label>
                <input
                  value={formData.serviceAreas}
                  onChange={(e) => setFormData({ ...formData, serviceAreas: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  placeholder="e.g. Austin, TX"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                  rows={3}
                />
              </div>
              {error && <p className="text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
              >
                {submitting ? "Registering..." : "Register"}
              </button>
            </div>
          </form>
        )}

        {/* Search */}
        <div className="flex gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name..."
            className="flex-1 bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
          />
          <input
            value={serviceAreas}
            onChange={(e) => setServiceAreas(e.target.value)}
            placeholder="Filter by service area..."
            className="flex-1 bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
          />
          <button
            onClick={handleSearch}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
          >
            Search
          </button>
        </div>

        {/* Loading / Error / Empty */}
        {loading && <p className="text-[#f59e0b]">Loading businesses...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && businesses.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg mb-2">No businesses found</p>
            <p>Be the first to register!</p>
          </div>
        )}

        {/* Business cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {businesses.map((biz) => (
            <div key={biz.id} className="border border-[#f59e0b]/30 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                {biz.owner?.image ? (
                  <Image
                    src={biz.owner.image}
                    alt={biz.owner.name || "Business owner"}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#f59e0b]/30 flex items-center justify-center">
                    <span className="text-[#f59e0b] text-lg font-bold">{biz.name?.charAt(0)?.toUpperCase() || "B"}</span>
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-bold text-white">{biz.name}</h3>
                  <p className="text-[#f59e0b]/70 text-sm">{biz.serviceAreas}</p>
                </div>
              </div>

              {biz.description && <p className="text-gray-300 mb-3">{biz.description}</p>}

              <div className="flex gap-3 mt-4 text-xs text-gray-500">
                <span>{biz.quoteRequests?.length || 0} quote requests</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
