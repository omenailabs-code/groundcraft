"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function DigitalProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const res = await fetch("/api/digital-products")
        if (res.ok) {
          const data = await res.json()
          setProducts(data)
        }
      } catch {
        console.error("Failed to load products")
      }
      setLoading(false)
    }
    load()
  }, [])

  async function handleDownload(product: any) {
    try {
      const res = await fetch(`/api/digital-products/${product.id}/download`, {
        method: "GET",
      })
      if (res.ok) {
        window.open(product.fileUrl, "_blank")
      }
    } catch {
      window.open(product.fileUrl, "_blank")
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Digital Products</h1>

        {/* Loading */}
        {loading && <p className="text-[#f59e0b]">Loading products...</p>}

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-[#f59e0b]/30 rounded-lg p-6 cursor-pointer hover:border-[#f59e0b]"
              onClick={() => setSelectedProduct(product)}
            >
              <h3 className="text-xl font-bold text-white mb-2">{product.title}</h3>
              <p className="text-[#f59e0b] font-bold mb-4">
                {product.price !== null && product.price !== undefined ? `$${product.price}` : "Free"}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleDownload(product)
                }}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-4 py-2 rounded hover:bg-[#d97706] w-full"
              >
                Download
              </button>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {!loading && products.length === 0 && (
          <div className="text-center text-gray-400 py-16">
            <p className="text-lg mb-2">No digital products yet</p>
            <p>Check back soon!</p>
          </div>
        )}

        {/* Product detail modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelectedProduct(null)}>
            <div
              className="bg-[#0a192f] border border-[#f59e0b]/50 rounded-lg max-w-lg w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#f59e0b]"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold text-white mb-4">{selectedProduct.title}</h2>
              <p className="text-[#f59e0b] font-bold mb-4">
                {selectedProduct.price !== null && selectedProduct.price !== undefined ? `$${selectedProduct.price}` : "Free"}
              </p>
              <button
                onClick={() => handleDownload(selectedProduct)}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-3 rounded hover:bg-[#d97706] w-full"
              >
                Download Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
