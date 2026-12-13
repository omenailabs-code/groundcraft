"use client"

import { useState, useEffect } from "react"

export default function AdCampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    advertiserId: "",
    type: "",
    content: "",
    startDate: "",
    endDate: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const res = await fetch("/api/ad-campaigns")
        if (res.ok) {
          const data = await res.json()
          setCampaigns(data)
        }
      } catch {
        console.error("Failed to load campaigns")
      }
      setLoading(false)
    }
    load()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError("")

    const res = await fetch("/api/ad-campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (!res.ok) {
      const err = await res.json()
      setError(err.error || "Failed to create campaign")
    } else {
      setShowForm(false)
      setFormData({ advertiserId: "", type: "", content: "", startDate: "", endDate: "" })
      alert("Campaign created successfully!")
    }

    setSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Ad Campaigns</h1>

        {/* Create campaign form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-8 p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">Create New Campaign</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Advertiser ID</label>
                <input
                  value={formData.advertiserId}
                  onChange={(e) => setFormData({ ...formData, advertiserId: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Campaign Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                >
                  <option value="">Select type</option>
                  <option value="display">Display</option>
                  <option value="social">Social Media</option>
                  <option value="video">Video</option>
                  <option value="search">Search</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Ad Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                  rows={4}
                  placeholder="Ad text or description..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Start Date</label>
                  <input
                    type="datetime-local"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">End Date</label>
                  <input
                    type="datetime-local"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  />
                </div>
              </div>
              {error && <p className="text-red-500">{error}</p>}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
                >
                  {submitting ? "Creating..." : "Create Campaign"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-[#0a192f] border border-[#f59e0b]/50 text-[#f59e0b] px-6 py-2 rounded hover:bg-[#0a192f]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Campaign list */}
        {!showForm && (
          <div className="space-y-4">
            {loading && <p className="text-[#f59e0b]">Loading...</p>}
            {campaigns.length === 0 && <p className="text-gray-400">No campaigns yet</p>}

            {campaigns.map((campaign) => (
              <div key={campaign.id} className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{campaign.type} Campaign</h3>
                    <p className="text-gray-400 text-sm">{campaign.content?.substring(0, 80)}...</p>
                  </div>
                  <span className="px-3 py-1 bg-[#f59e0b]/20 text-[#f59e0b] text-xs rounded font-bold">
                    {campaign.impressions || 0} impressions
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-gray-400 mt-2">
                  <span>Start: {new Date(campaign.startDate).toLocaleDateString()}</span>
                  <span>End: {new Date(campaign.endDate).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action button */}
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706]"
        >
          {showForm ? "Cancel" : "+ New Campaign"}
        </button>
      </div>
    </div>
  )
}