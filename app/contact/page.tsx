"use client"

import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      // Simulate sending email (you would replace this with actual email service)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch {
      setError("Failed to send message. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Contact Us</h1>

        {/* Success message */}
        {submitted && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded">
            <p className="text-green-500">Thank you for your message! We'll get back to you soon.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact form */}
          <div className="p-6 border border-[#f59e0b]/30 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                    rows={6}
                    required
                  />
                </div>
                {error && <p className="text-red-500">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <div className="p-6 border border-[#f59e0b]/30 rounded-lg">
              <h2 className="text-xl font-bold text-white mb-4">Get in Touch</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-[#f59e0b] font-semibold mb-1">Email</h3>
                  <p className="text-gray-300">support@groundcraft.com</p>
                </div>
                <div>
                  <h3 className="text-[#f59e0b] font-semibold mb-1">Phone</h3>
                  <p className="text-gray-300">+1 (555) 123-4567</p>
                </div>
                <div>
                  <h3 className="text-[#f59e0b] font-semibold mb-1">Location</h3>
                  <p className="text-gray-300">Austin, Texas</p>
                </div>
                <div>
                  <h3 className="text-[#f59e0b] font-semibold mb-1">Business Hours</h3>
                  <p className="text-gray-300">Mon-Fri: 8am - 6pm CST</p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-[#f59e0b]/30 rounded-lg">
              <h2 className="text-xl font-bold text-white mb-4">Follow Us</h2>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-gray-300 hover:text-[#f59e0b] text-lg"
                  title="Facebook"
                >
                  f
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-[#f59e0b] text-lg"
                  title="Twitter"
                >
                  t
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-[#f59e0b] text-lg"
                  title="Instagram"
                >
                  i
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
