'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useNews } from '@/context/NewsContext';
import { CATEGORIES, Category } from '@/types/news';
import {
  Phone,
  Search,
  Shield,
  CloudSun,
  PenTool,
  Menu,
  X,
  Radio,
  Building2,
} from 'lucide-react';

export default function Header() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isAdminLoggedIn,
  } = useNews();

  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentDate(
        now.toLocaleDateString('en-PH', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      );
      setCurrentTime(
        now.toLocaleTimeString('en-PH', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      {/* Top Gov & Emergency Info Bar */}
      <div className="bg-qc-blue-dark text-slate-100 text-xs py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          {/* Left: Hotlines */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium text-amber-300">
              <Phone className="w-3.5 h-3.5" />
              QC Helpline: <strong className="text-white">122</strong>
            </span>
            <span className="hidden sm:inline-block text-slate-400">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Shield className="w-3.5 h-3.5 text-sky-400" />
              PS4 Novaliches: (02) 8936-4357
            </span>
            <span className="hidden lg:inline-block text-slate-400">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              Novaliches District Hospital: (02) 8938-0911
            </span>
          </div>

          {/* Right: Weather & Live Time */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="hidden sm:flex items-center gap-1 text-slate-200">
              <CloudSun className="w-3.5 h-3.5 text-amber-400" />
              <span>Novaliches/Fairview: 31°C Fair</span>
            </div>
            <span className="hidden sm:inline-block text-slate-400">|</span>
            <div className="flex items-center gap-1.5 text-slate-200">
              <span>{currentDate}</span>
              <span className="text-amber-300 font-bold hidden md:inline">
                {currentTime} PHT
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Masthead Banner */}
      <div className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50/50 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3.5">
            {/* QC District 5 Seal Icon */}
            <div className="w-14 h-14 rounded-full bg-qc-blue flex-shrink-0 flex items-center justify-center text-white shadow-md border-2 border-qc-gold">
              <div className="text-center">
                <span className="block text-[9px] font-black tracking-widest text-qc-gold leading-none">
                  QC
                </span>
                <span className="block text-lg font-black leading-tight tracking-tighter">
                  D5
                </span>
                <span className="block text-[8px] font-semibold text-slate-200 leading-none">
                  NOV
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="inline-block bg-qc-gold text-slate-900 font-black text-[10px] uppercase px-2 py-0.5 rounded tracking-wider">
                  The Voice of Novaliches & Fairview
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                  Live Edition
                </span>
              </div>
              <Link href="/">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-tight text-slate-900 hover:text-qc-blue transition-colors">
                  QC NEWS NOW
                </h1>
              </Link>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Quezon City 5th Congressional District Community Journal &bull; 14 Barangays
              </p>
            </div>
          </div>

          {/* Search & Admin Quick Link */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, barangays..."
                className="w-full text-xs pl-9 pr-3 py-2 bg-slate-100 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-qc-blue focus:bg-white text-slate-800 transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Admin Portal Button */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-qc-blue text-white hover:bg-qc-blue-light transition-all shadow-sm hover:shadow active:scale-95"
            >
              <PenTool className="w-3.5 h-3.5 text-qc-gold" />
              <span>Admin Desk</span>
              {isAdminLoggedIn && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-0.5" />
              )}
            </Link>

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Bar (Desktop) */}
      <nav className="hidden md:block bg-slate-900 text-slate-200 text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto py-0">
          <div className="flex items-center space-x-1 py-1">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-2 rounded-md font-semibold tracking-wide transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-qc-gold text-slate-950 font-bold'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              ALL NEWS
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as Category)}
                className={`px-3 py-2 rounded-md tracking-wide whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-qc-blue text-white font-bold border-b-2 border-qc-gold'
                    : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-[11px] text-slate-400 tracking-wider font-mono uppercase pl-4 hidden lg:block">
            NOVALICHES ACTION CENTER
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-slate-200 px-4 py-3 border-t border-slate-800">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            News Categories
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => {
                setSelectedCategory('All');
                setIsMobileMenuOpen(false);
              }}
              className={`text-left px-2.5 py-1.5 rounded text-xs ${
                selectedCategory === 'All'
                  ? 'bg-qc-gold text-slate-950 font-bold'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              All News
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat as Category);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-2.5 py-1.5 rounded text-xs truncate ${
                  selectedCategory === cat
                    ? 'bg-qc-blue text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
