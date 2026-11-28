'use client';

import React, { useState, useEffect } from 'react';
import { useNews } from '@/context/NewsContext';
import { AlertTriangle, ChevronRight, ChevronLeft } from 'lucide-react';

export default function BreakingTicker() {
  const { breakingArticles, setActiveArticle } = useNews();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (breakingArticles.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % breakingArticles.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [breakingArticles.length]);

  if (breakingArticles.length === 0) return null;

  const current = breakingArticles[currentIndex] || breakingArticles[0];

  return (
    <div className="bg-red-700 text-white border-b border-red-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs">
        {/* Left: Badge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="flex items-center gap-1.5 bg-white text-red-700 font-black px-2.5 py-1 rounded font-sans uppercase tracking-wider text-[11px] shadow-sm animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5 text-red-600 fill-current" />
            Breaking News
          </span>
          <span className="hidden md:inline-block text-red-200 text-[11px] font-medium">
            [D5 Advisory]
          </span>
        </div>

        {/* Center: Article Title */}
        <div className="flex-1 overflow-hidden">
          <button
            onClick={() => setActiveArticle(current)}
            className="text-left font-semibold text-white hover:text-amber-200 transition-colors truncate block w-full text-xs sm:text-sm group"
          >
            <span className="text-amber-300 font-bold mr-2">[{current.barangay}]</span>
            <span>{current.title}</span>
            <span className="ml-2 text-red-200 group-hover:underline text-[11px]">
              Read &rarr;
            </span>
          </button>
        </div>

        {/* Right: Controls */}
        {breakingArticles.length > 1 && (
          <div className="flex items-center gap-1 flex-shrink-0 text-red-100">
            <span className="text-[10px] font-mono mr-1 hidden sm:inline">
              {currentIndex + 1}/{breakingArticles.length}
            </span>
            <button
              onClick={() =>
                setCurrentIndex(
                  (prev) => (prev - 1 + breakingArticles.length) % breakingArticles.length
                )
              }
              aria-label="Previous Breaking Article"
              className="p-1 rounded hover:bg-red-800 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev + 1) % breakingArticles.length)
              }
              aria-label="Next Breaking Article"
              className="p-1 rounded hover:bg-red-800 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
