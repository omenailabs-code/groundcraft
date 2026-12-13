"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function ShowcasePage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<any>(null)

  useEffect(() => {
    async function loadProjects() {
      setLoading(true)
      try {
        const url = category === "all" ? "/api/portfolio" : `/api/portfolio?category=${category}`
        const res = await fetch(url)
        if (res.ok) {
          const data = await res.json()
          setProjects(data)
        }
      } catch {
        console.error("Failed to load projects")
      }
      setLoading(false)
    }
    loadProjects()
  }, [category])

  const categories = ["all", "plumbing", "electrical", "roofing", "flooring", "painting", "masonry", "other"]

  const getProjectImage = (project: any) => {
    if (project.afterPhotos && project.afterPhotos.length > 0) {
      return project.afterPhotos[0]
    }
    if (project.beforePhotos && project.beforePhotos.length > 0) {
      return project.beforePhotos[0]
    }
    return "/placeholder.jpg"
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Project Showcases</h1>

        {/* Category filter */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded whitespace-nowrap ${
                category === cat
                  ? "bg-[#f59e0b] text-[#0a192f] font-bold"
                  : "bg-[#0a192f] border border-[#f59e0b]/30 text-gray-300 hover:border-[#f59e0b]"
              }`}
            >
              {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && <p className="text-[#f59e0b]">Loading showcases...</p>}

        {/* Project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="border border-[#f59e0b]/30 rounded-lg overflow-hidden cursor-pointer hover:border-[#f59e0b] transition"
            >
              <div className="relative w-full aspect-video">
                <Image
                  src={getProjectImage(project)}
                  alt={project.title || "Project"}
                  width={600}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="text-[#f59e0b]/70 text-sm mb-2">{project.business?.name}</p>
                {project.category && <p className="text-gray-400 text-xs">{project.category}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {!loading && projects.length === 0 && (
          <div className="text-center text-gray-400 py-16">
            <p className="text-lg mb-2">No showcases in this category</p>
            <p>Browse all categories for more projects</p>
          </div>
        )}

        {/* Project detail modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelectedProject(null)}>
            <div
              className="bg-[#0a192f] border border-[#f59e0b]/50 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#f59e0b]"
              >
                ✕
              </button>
              <Image
                src={getProjectImage(selectedProject)}
                alt={selectedProject.title}
                width={800}
                height={400}
                className="w-full rounded-lg mb-4"
              />
              <h2 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h2>
              <p className="text-[#f59e0b]/70 mb-4">{selectedProject.business?.name}</p>
              {selectedProject.description && <p className="text-gray-300 mb-4 whitespace-pre-wrap">{selectedProject.description}</p>}
              {selectedProject.category && <p className="text-gray-500 text-sm">{selectedProject.category}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
