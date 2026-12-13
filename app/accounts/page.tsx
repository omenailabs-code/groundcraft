"use client"

import { useState, useEffect } from "react"

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAccounts() {
      setLoading(true)
      try {
        const res = await fetch("/api/accounts")
        if (res.ok) {
          const data = await res.json()
          setAccounts(data)
        }
      } catch {
        console.error("Failed to load accounts")
      }
      setLoading(false)
    }
    loadAccounts()
  }, [])

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Connected Accounts</h1>

        {/* Add account button */}
        <div className="mb-6">
          <button className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706]">
            + Connect New Account
          </button>
        </div>

        {/* Account list */}
        <div className="space-y-3">
          {loading && <p className="text-[#f59e0b]">Loading accounts...</p>}

          {accounts.length === 0 ? (
            <div className="p-8 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f] text-center">
              <p className="text-gray-400">No social accounts connected</p>
              <p className="text-gray-500 text-sm mt-2">Connect Google, Facebook, or other services</p>
            </div>
          ) : (
            accounts.map((account) => (
              <div
                key={account.id}
                className="p-4 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    account.provider === "google" ? "bg-blue-500/20" :
                    account.provider === "facebook" ? "bg-blue-600/20" :
                    "bg-gray-500/20"
                  }`}>
                    <span className="text-sm font-bold">{account.provider?.charAt(0)?.toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{account.provider || "Unknown"}</p>
                    <p className="text-gray-400 text-sm">{account.accountId || account.email || "N/A"}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-3 py-1 rounded hover:bg-[#f59e0b]/30">
                    View Details
                  </button>
                  <button className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-3 py-1 rounded hover:bg-[#f59e0b]/30">
                    Disconnect
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}