"use client"

import { useState } from "react"

export default function BusinessRegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceAreas: "",
    description: "",
    phone: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError("")
    setSuccess("")

    try {
      const res = await fetch("/api/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json()
        setError(err.error || "Registration failed")
      } else {
        setSuccess("Business registered successfully!")
        setFormData({ name: "", email: "", serviceAreas: "", description: "", phone: "" })
      }
    } catch {
      setError("Registration failed")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Register a Business</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Business Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="e.g. Austin Plumb Masters"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="business@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Service Areas</label>
            <input
              type="text"
              name="serviceAreas"
              value={formData.serviceAreas}
              onChange={handleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
              placeholder="e.g. Austin, TX and surrounding areas"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
              rows={4}
              placeholder="Describe your services..."
            />
          </div>

          {error && <p className="text-red-500">{error}</p>}
          {success && <p className="text-green-500">{success}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
          >
            {submitting ? "Registering..." : "Register Business"}
          </button>
        </form>

        <div className="mt-6 p-4 border border-[#f59e0b]/30 rounded bg-[#0a192f]">
          <h3 className="text-lg font-bold text-white mb-2">What You Can Do After Registration:</h3>
          <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
            <li>Receive quote requests from homeowners</li>
            <li>View and manage quote requests</li>
            <li>Upload portfolio photos</li>
            <li>Respond to inquiries</li>
          </ul>
        </div>
      </div>
    </div>
  )
}