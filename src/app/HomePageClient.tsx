'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import { Post, Category } from '@/types/news';
import { Newspaper, Bell } from 'lucide-react';

interface Props {
  initialPosts: Post[];
}

export default function HomePageClient({ initialPosts }: Props) {
  const [posts] = useState<Post[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const filteredPosts = posts.filter((post) => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="max-w-3xl mx-auto px-4 py-6">
        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs my-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0B2545] flex items-center justify-center mx-auto">
              <Newspaper className="w-7 h-7 text-[#134074]" />
            </div>
            <div className="space-y-1.5 max-w-sm mx-auto">
              <h2 className="text-xl font-serif font-black text-[#0B2545]">
                No News Articles Published Yet
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Stay tuned for real-time community reports, traffic advisories, and local government updates across Novaliches and District 5.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[11px] font-medium">
              <Bell className="w-3.5 h-3.5 text-[#00B4D8]" />
              <span>Monitoring live district channels</span>
            </div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500 my-6">
            <p className="text-sm font-semibold">No posts found under &quot;{selectedCategory}&quot;.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-3 text-xs text-[#00B4D8] font-bold underline"
            >
              Show All Updates
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        <footer className="mt-12 text-center text-xs text-slate-400 pb-8">
          &copy; {new Date().getFullYear()} QC News Now &bull; Novaliches, Fairview & Quezon City News.
        </footer>
      </main>
    </div>
  );
}
