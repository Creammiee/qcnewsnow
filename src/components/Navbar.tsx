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
        {/* Header Title & Tagline */}
        <div className="flex items-center justify-between border-b border-[#134074]/60 pb-2.5">
          <Link href="/" className="group block">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight uppercase font-serif text-white group-hover:text-[#00B4D8] transition-colors leading-none">
              QC NEWS NOW
            </h1>
            <p className="text-[11px] text-[#00B4D8] tracking-widest font-semibold uppercase mt-0.5">
              Fast. Accurate. Community. &bull; Novaliches & District 5
            </p>
          </Link>
          <div className="text-right hidden sm:block">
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
