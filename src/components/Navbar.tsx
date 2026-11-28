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
    <header className="sticky top-0 z-30 bg-[#0B2545] text-white shadow-md">
      <div className="max-w-3xl mx-auto px-4 py-3">
        {/* Header Transparent Logo & Tagline — Clean Public View */}
        <div className="flex items-center justify-between border-b border-[#134074]/60 pb-2.5">
          <Link href="/" className="group flex items-center gap-3">
            <img
              src="/logo-white.png"
              alt="QC News Now"
              className="h-8 sm:h-9 w-auto object-contain transition-opacity group-hover:opacity-90"
            />
            <div className="border-l border-white/20 pl-3 hidden sm:block">
              <p className="text-[10px] text-[#00B4D8] tracking-widest font-semibold uppercase leading-tight">
                Fast. Accurate. Community.
              </p>
              <p className="text-[9px] text-slate-300 font-medium leading-tight">
                Quezon City District 5 &bull; Novaliches
              </p>
            </div>
          </Link>

          <div className="text-right">
            <span className="inline-block bg-[#134074] text-slate-200 text-[10px] font-mono px-2 py-0.5 rounded">
              Quezon City, PH
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pt-2.5 pb-0.5 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#00B4D8] text-slate-950 shadow-sm'
                    : 'bg-[#134074]/70 text-slate-200 hover:bg-[#134074] hover:text-white'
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
