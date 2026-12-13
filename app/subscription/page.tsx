"use client"

import { useState, useEffect } from "react"

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState("free")
  const [subscribing, setSubscribing] = useState(false)

  const plans = [
    {
      id: "free",
      name: "Free",
      price: 0,
      features: ["Basic profile", "Limited posts", "Community access"],
    },
    {
      id: "basic",
      name: "Basic",
      price: 9.99,
      features: ["Unlimited posts", "Portfolio uploads", "Quote notifications"],
    },
    {
      id: "premium",
      name: "Premium",
      price: 19.99,
      features: ["All Basic features", "Project showcases", "Ad campaigns"],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 49.99,
      features: ["All Premium features", "Analytics dashboard", "Priority support"],
    },
  ]

  async function handleSubscribe(planId: string) {
    setSubscribing(true)
    try {
      const res = await fetch("/api/subscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: (window as any).__NEXT_AUTH__.token?.user?.id,
          planType: planId,
          status: "active",
          renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        }),
      })

      if (res.ok) {
        setCurrentPlan(planId)
        alert(`Successfully subscribed to ${plans.find((p) => p.id === planId)?.name} plan!`)
      }
    } catch {
      alert("Subscription failed")
    } finally {
      setSubscribing(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#f59e0b] mb-8">Choose Your Plan</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 border rounded-lg ${
                currentPlan === plan.id
                  ? "border-[#f59e0b] bg-[#f59e0b]/10"
                  : "border-[#f59e0b]/30 bg-[#0a192f]"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <span className="text-2xl font-bold text-[#f59e0b]">${plan.price}</span>
              </div>
              <ul className="space-y-2 mb-6 text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-[#f59e0b]">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={subscribing}
                className={`w-full py-2 rounded font-bold ${
                  currentPlan === plan.id
                    ? "bg-[#f59e0b] text-[#0a192f] hover:bg-[#d97706]"
                    : "bg-[#f59e0b]/30 text-[#f59e0b] hover:bg-[#f59e0b]/40"
                } disabled:opacity-50`}
              >
                {currentPlan === plan.id ? "Selected" : currentPlan === "free" ? "Free Plan" : "Subscribe"}
              </button>
            </div>
          ))}
        </div>

        {/* Current subscription */}
        <div className="p-6 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
          <h2 className="text-xl font-bold text-white mb-4">Your Current Plan</h2>
          <div className="flex items-center gap-4">
            <div className="text-center p-4 border border-[#f59e0b]/30 rounded">
              <p className="text-gray-400">Plan</p>
              <p className="text-white font-bold">{plans.find((p) => p.id === currentPlan)?.name}</p>
            </div>
            <div className="text-center p-4 border border-[#f59e0b]/30 rounded">
              <p className="text-gray-400">Price</p>
              <p className="text-white font-bold">${plans.find((p) => p.id === currentPlan)?.price}</p>
            </div>
            <div className="text-center p-4 border border-[#f59e0b]/30 rounded">
              <p className="text-gray-400">Status</p>
              <p className="text-green-500 font-bold">Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}