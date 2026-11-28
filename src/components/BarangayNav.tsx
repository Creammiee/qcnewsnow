'use client';

import React from 'react';
import { useNews } from '@/context/NewsContext';
import { D5_BARANGAYS, Barangay } from '@/types/news';
import { MapPin } from 'lucide-react';

export default function BarangayNav() {
  const { selectedBarangay, setSelectedBarangay, articles } = useNews();

  // Calculate count for each barangay
  const published = articles.filter((a) => a.status === 'published');
  const getCount = (b: Barangay) => {
    if (b === 'All Barangays') return published.length;
    return published.filter((a) => a.barangay === b || a.barangay === 'District-wide').length;
  };

  return (
    <div className="bg-white border-b border-slate-200 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-qc-blue" />
            <span>Select Barangay Coverage:</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
            14 Barangays of Novaliches & Fairview
          </span>
        </div>

        {/* Scrollable Barangay Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-slate-300">
          <button
            onClick={() => setSelectedBarangay('All Barangays')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              selectedBarangay === 'All Barangays'
                ? 'bg-qc-blue text-white shadow-sm ring-2 ring-qc-blue/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>All Barangays</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedBarangay === 'All Barangays'
                  ? 'bg-qc-gold text-slate-900'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {getCount('All Barangays')}
            </span>
          </button>

          {D5_BARANGAYS.map((barangay) => {
            const count = getCount(barangay);
            const isSelected = selectedBarangay === barangay;
            return (
              <button
                key={barangay}
                onClick={() => setSelectedBarangay(barangay)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-qc-blue text-white shadow-sm ring-2 ring-qc-blue/30 font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{barangay}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-qc-gold text-slate-900'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
