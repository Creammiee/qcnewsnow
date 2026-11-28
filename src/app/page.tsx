'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import { Post, Category } from '@/types/news';
import { getPosts } from '@/lib/supabase';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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
        {loading ? (
          <div className="text-center py-16 text-slate-400 text-sm">
            Loading latest Quezon City & District 5 updates...
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            <p className="text-sm font-semibold">No posts found in &quot;{selectedCategory}&quot;.</p>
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
          &copy; {new Date().getFullYear()} QC News Now &bull; Serving Novaliches, Fairview, and Quezon City.
        </footer>
      </main>
    </div>
  );
}
