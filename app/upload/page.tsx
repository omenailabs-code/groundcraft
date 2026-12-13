"use client"

import { useState } from "react"

export default function MediaUploadPage() {
  const [uploading, setUploading] = useState(false)
  const [url, setUrl] = useState("")

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault()
    setUploading(true)

    const formData = new FormData()
    formData.append("file", new File(["dummy"], "image.jpg", { type: "image/jpeg" }))
    formData.append("folder", "media")
    formData.append("type", "image")

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      setUrl(data.url)
    } catch {
      alert("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Media Upload</h1>

        <form onSubmit={handleUpload} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Select File</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  const file = e.target.files[0]
                  const url = URL.createObjectURL(file)
                  setUrl(url)
                }
              }}
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
            />
          </div>

          {url && <p className="text-gray-300">Selected: {url.substring(0, 50)}...</p>}

          <div>
            <label className="block text-sm text-gray-300 mb-1">Folder</label>
            <input
              defaultValue="media"
              className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </form>

        {url && (
          <div className="mt-6 p-4 border border-[#f59e0b]/30 rounded">
            <p className="text-gray-400 mb-2">Upload URL:</p>
            <p className="text-[#f59e0b]">{url}</p>
          </div>
        )}
      </div>
    </div>
  )
}
