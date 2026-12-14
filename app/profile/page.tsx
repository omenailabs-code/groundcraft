"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { useSession } from "next-auth/react"

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    bio: '',
    location: '',
    website: ''
  })
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [userPosts, setUserPosts] = useState<any[]>([])
  const [postLoading, setPostLoading] = useState(true)
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    async function loadProfile() {
      if (status === 'loading') return
      if (!session?.user) {
        router.push('/login')
        return
      }

      const res = await fetch(`/api/profile?userId=${session.user.id}`)
      if (res.ok) {
        const data = await res.json()
        setProfile(data)
        setFormData({
          name: data.name || '',
          image: data.image || '',
          bio: data.profileData?.bio || '',
          location: data.profileData?.location || '',
          website: data.profileData?.website || '',
        })
      }
      setLoading(false)
    }
    loadProfile()
  }, [status, session?.user?.id])

  useEffect(() => {
    async function loadPosts() {
      if (!session?.user?.id) return
      setPostLoading(true)
      try {
        const res = await fetch(`/api/posts?category=all&limit=100`)
        if (res.ok) {
          const allPosts = await res.json()
          setUserPosts(allPosts.filter((p: any) => p.userId === session.user.id))
        }
      } catch {
        // silently fail
      }
      setPostLoading(false)
    }
    loadPosts()
  }, [session?.user?.id])

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const res = await fetch('/api/profile', {
      method: 'POST',
      body: JSON.stringify({
        name: formData.name,
        image: formData.image,
        profileData: {
          bio: formData.bio,
          location: formData.location,
          website: formData.website,
        }
      }),
      headers: {
        'Content-Type': 'application/json',
      }
    })

    if (res.ok) {
      setProfile(await res.json())
      alert('Profile updated!')
    } else {
      setError('Failed to update profile')
    }
    setSaving(false)
  }

  if (loading) return <div className="p-24 text-center text-[#f59e0b]">Loading profile...</div>

  return (
    <div className="min-h-screen bg-[#0a192f]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Profile card */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#f59e0b] mb-6">Your Profile</h1>

          {profile && profile.profileData && (
            <div className="mb-6 p-6 border border-[#f59e0b]/30 rounded-lg bg-[#0a192f]">
              <div className="flex items-center gap-4 mb-4">
                {profile.image ? (
                  <Image
                    src={profile.image}
                    alt={profile.name || "User"}
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#f59e0b]/30 flex items-center justify-center">
                    <span className="text-[#f59e0b] text-2xl font-bold">{profile.name?.charAt(0)?.toUpperCase() || "U"}</span>
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold text-white">{profile.name}</h2>
                  <p className="text-[#f59e0b]/70 text-sm">{profile.role}</p>
                </div>
              </div>

              {profile.profileData.bio && (
                <p className="text-gray-300 mb-2">{profile.profileData.bio}</p>
              )}
              {(profile.profileData.location || profile.profileData.website) && (
                <p className="text-gray-400 text-sm">
                  {profile.profileData.location && <span>{profile.profileData.location}</span>}
                  {profile.profileData.location && profile.profileData.website && <span> • </span>}
                  {profile.profileData.website && <span>{profile.profileData.website}</span>}
                </p>
              )}
            </div>
          )}

          {/* Update form */}
          <form onSubmit={handleUpdate} className="p-6 border border-[#f59e0b]/30 rounded-lg">
            <h3 className="text-lg font-semibold text-[#f59e0b] mb-4">Update Profile</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Name</label>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Profile Image URL</label>
                <input
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b] resize-none"
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Location</label>
                  <input
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Website</label>
                  <input
                    value={formData.website}
                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#f59e0b]/50 rounded px-3 py-2 text-white focus:outline-none focus:border-[#f59e0b]"
                  />
                </div>
              </div>

              {error && <p className="text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={saving}
                className="bg-[#f59e0b] text-[#0a192f] font-bold px-6 py-2 rounded hover:bg-[#d97706] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Update Profile"}
              </button>
            </div>
          </form>
        </div>

        {/* Your Posts */}
        <div>
          <h2 className="text-xl font-bold text-[#f59e0b] mb-4">Your Posts ({userPosts.length})</h2>
          {postLoading ? (
            <p className="text-gray-400">Loading...</p>
          ) : userPosts.length === 0 ? (
            <p className="text-gray-400">No posts yet. <button onClick={() => router.push("/feed")} className="text-[#f59e0b] underline">Go to Feed</button></p>
          ) : (
            <div className="space-y-3">
              {userPosts.map((post) => (
                <div key={post.id} className="border border-[#f59e0b]/30 rounded-lg p-4">
                  <div className="text-gray-300 whitespace-pre-wrap mb-2">{post.content}</div>
                  <div className="text-xs text-gray-500 flex gap-4">
                    <span>{post.likes} likes</span>
                    <span>{post.comments?.length || 0} comments</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
