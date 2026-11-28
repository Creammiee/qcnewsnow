'use client';

import React from 'react';
import { useNews } from '@/context/NewsContext';
import { Clock, Eye, Tag, AlertCircle } from 'lucide-react';

export default function HeroFeatured() {
  const { featuredArticle, subFeaturedArticles, setActiveArticle, selectedBarangay, selectedCategory } = useNews();

  // If user has filtered by a specific barangay or category, we might want to let the main grid show first if the featured isn't matching
  if (!featuredArticle) return null;

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const isFiltered = selectedBarangay !== 'All Barangays' || selectedCategory !== 'All';

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4 border-b-2 border-slate-900 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-sm"></span>
          <h2 className="text-xl sm:text-2xl font-serif font-black tracking-tight text-slate-900 uppercase">
            Top Stories & Highlights
          </h2>
        </div>
        {isFiltered && (
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
            Filtered view: {selectedBarangay} &bull; {selectedCategory}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Hero Card (8 Cols) */}
        <div className="lg:col-span-8">
          <div
            onClick={() => setActiveArticle(featuredArticle)}
            className="group relative cursor-pointer overflow-hidden rounded-xl bg-slate-900 text-white shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[420px] sm:min-h-[480px]"
          >
            {/* Background Image with Zoom Effect */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ backgroundImage: `url(${featuredArticle.imageUrl})` }}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

            {/* Badges on Top */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-qc-gold text-slate-950 text-xs font-black px-2.5 py-1 rounded uppercase tracking-wider shadow-sm">
                  {featuredArticle.category}
                </span>
                <span className="bg-qc-blue text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">
                  Brgy. {featuredArticle.barangay}
                </span>
              </div>
              {featuredArticle.isBreaking && (
                <span className="bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded flex items-center gap-1 shadow-sm uppercase animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Breaking
                </span>
              )}
            </div>

            {/* Content at Bottom */}
            <div className="relative p-6 sm:p-8 z-10 space-y-3">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-white group-hover:text-amber-200 transition-colors leading-tight">
                {featuredArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-200 line-clamp-2 font-sans font-light">
                {featuredArticle.summary}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-700/60 text-xs text-slate-300 font-sans">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-white">By {featuredArticle.author}</span>
                  <span>&bull;</span>
                  <span>{formatDate(featuredArticle.publishedAt)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-qc-gold" />
                    {featuredArticle.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    {featuredArticle.views} views
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-featured Side Column (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {subFeaturedArticles.map((article, idx) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer bg-white rounded-xl border border-slate-200 hover:border-qc-blue hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col flex-1"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${article.imageUrl})` }}
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="bg-slate-900/90 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    {article.category}
                  </span>
                  <span className="bg-qc-blue text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                    {article.barangay}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900 group-hover:text-qc-blue transition-colors line-clamp-2 leading-snug mb-2">
                    {article.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 font-sans mb-3">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                  <span className="font-medium text-slate-700">{article.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
