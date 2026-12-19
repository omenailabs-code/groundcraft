'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [postContent, setPostContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (postContent.trim()) {
      alert('Post created! (Integration required)');
      setPostContent('');
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200 z-50 px-6">
        <div className="flex items-center justify-between h-16">
          <div 
            className="text-2xl font-extrabold text-blue-900 flex items-center gap-2 cursor-pointer"
            onClick={() => router.push('/')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">G</span>
            </div>
            <span className="text-teal-400">Craft</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-500 hover:text-blue-900 font-medium transition-colors">Explore</a>
            <a href="#" className="text-gray-500 hover:text-blue-900 font-medium transition-colors">Forums</a>
            <a href="#" className="text-gray-500 hover:text-blue-900 font-medium transition-colors">Community</a>
            <a href="#" className="text-gray-500 hover:text-blue-900 font-medium transition-colors">Premium</a>
            <button 
              className="bg-blue-900 text-white px-5 py-2 rounded-xl font-semibold hover:bg-teal-400 transition-all transform hover:-translate-y-0.5"
              onClick={() => router.push('/register')}
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-20 pb-12 max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-[280px_1fr_320px] gap-6">
          {/* Left Sidebar */}
          <aside className="sticky top-16 h-[calc(100vh-100px)]">
            <nav className="space-y-2">
              <a 
                href="/feed"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  router.pathnameValue === '/feed' ? 'bg-blue-900 text-white' : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
                Feed
              </a>
              <a 
                href="#"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:bg-gray-100 text-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                Notifications
              </a>
              <a 
                href="#"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:bg-gray-100 text-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Messages
              </a>
              <a 
                href="#"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:bg-gray-100 text-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10c-1.09 0-2.07.368-2.911 1.006L11 14l1-1.094C10.536 13.132 9.553 13 8.5 13c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8c0 1.047-.208 2.015-.568 2.911M12 14c.728 0 1.366.24 1.909.646l1-1.007C14.532 13.387 13.708 13 12 13s-2.532.387-3.164.933l1 1.007C9.634 14.24 10.272 14 11 14z" />
                </svg>
                Your Story
              </a>
            </nav>
          </aside>

          {/* Main Feed */}
          <main className="max-w-[600px]">
            <div className="bg-gradient-to-br from-blue-900 to-gray-800 rounded-2xl p-8 text-white mb-8">
              <h1 className="text-3xl font-bold mb-2">Welcome to GroundCraft</h1>
              <p className="opacity-90 mb-6">The ultimate platform for horticulture enthusiasts and craftspersons</p>
              <button className="bg-teal-400 text-blue-900 px-6 py-3 rounded-xl font-semibold hover:bg-teal-300 transition-colors">
                Get Started
              </button>
            </div>

            {/* Create Post */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
              <textarea
                className="w-full border-0 bg-gray-100 rounded-xl px-4 py-4 min-h-[100px] resize-none focus:ring-2 focus:ring-teal-400 outline-none"
                placeholder="What's happening in your horticulture world?"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium">
                    <span>📷</span> Photo
                  </button>
                  <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium">
                    <span>🎥</span> Video
                  </button>
                  <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium">
                    <span>📍</span> Location
                  </button>
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={!postContent.trim()}
                  className="bg-blue-900 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Post
                </button>
              </div>
            </div>

            {/* Feed Posts */}
            {[1, 2, 3].map((i) => (
              <article key={i} className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full"></div>
                  <div>
                    <h3 className="font-semibold text-blue-900">Dan Brown</h3>
                    <span className="text-gray-500 text-sm">{i}h ago</span>
                  </div>
                  <svg className="w-5 h-5 ml-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </div>
                <p className="text-gray-900 mb-4">{i} {Math.random() > 0.5 ? 'finished building' : 'exploring sustainable'} our new greenhouse! The attention to detail in every corner really pays off. 🌱</p>
                <div className="aspect-video bg-gradient-to-br from-teal-400 to-blue-500 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-6xl">🌿</span>
                </div>
                <div className="flex justify-around py-3 border-t border-gray-200">
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors text-sm font-medium">
                    <span>💬</span> 24
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors text-sm font-medium">
                    <span>❤️</span> 156
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors text-sm font-medium">
                    <span>↗️</span> 12
                  </button>
                </div>
              </article>
            ))}
          </main>

          {/* Right Sidebar */}
          <aside className="flex flex-col gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search GroundCraft..."
                className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-blue-900 transition-colors"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Trending</h3>
              <div className="space-y-3">
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">#GreenhouseBuilding</a>
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">#SustainableLiving</a>
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">#Horticulture</a>
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">#DIYProjects</a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Popular</h3>
              <div className="space-y-3">
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">@GroundCraftDesign</a>
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">@MelBrown</a>
                <a href="#" className="block hover:text-teal-400 transition-colors text-sm font-medium">@BuildWithDan</a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Recommended</h3>
              <a href="#" className="block bg-gradient-to-r from-blue-900 to-gray-800 text-white text-sm font-medium px-4 py-3 rounded-xl hover:opacity-90 transition-opacity">
                Join Premium for exclusive features
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
