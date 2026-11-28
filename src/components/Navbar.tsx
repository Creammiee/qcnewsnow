'use client';

import React from 'react';
import Link from 'next/link';
import { CATEGORIES, Category } from '@/types/news';

interface NavbarProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export default function Navbar({
  selectedCategory,
  onSelectCategory,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#0B2545]/95 backdrop-blur-md text-white border-b border-[#134074] shadow-xs">
      <div className="max-w-3xl mx-auto px-4 py-2 sm:py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
        {/* Logo and Tagline */}
        <div className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <img
              src="/logo-white.png"
              alt="QC News Now"
              className="h-6 sm:h-6.5 w-auto object-contain transition-opacity group-hover:opacity-90"
            />
            <span className="hidden md:inline-block text-[10px] text-[#00B4D8] font-bold tracking-wider uppercase border-l border-white/20 pl-2">
              District 5
            </span>
          </Link>
          <span className="sm:hidden text-[9px] text-slate-300 font-mono bg-[#134074] px-1.5 py-0.5 rounded">
            QC District 5
          </span>
        </div>

        {/* Category Filter Pills (Inline on desktop, sleek scroll on mobile) */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00B4D8] text-slate-950 shadow-xs'
                    : 'bg-[#134074]/60 text-slate-200 hover:bg-[#134074] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
