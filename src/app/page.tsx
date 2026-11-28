'use client';

import React from 'react';
import { useNews } from '@/context/NewsContext';
import BarangayNav from '@/components/BarangayNav';
import HeroFeatured from '@/components/HeroFeatured';
import ArticleCard from '@/components/ArticleCard';
import DistrictSidebar from '@/components/DistrictSidebar';
import { Newspaper, Filter, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const {
    filteredArticles,
    selectedBarangay,
    setSelectedBarangay,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    featuredArticle,
  } = useNews();

  const isFiltered =
    selectedBarangay !== 'All Barangays' ||
    selectedCategory !== 'All' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setSelectedBarangay('All Barangays');
    setSelectedCategory('All');
    setSearchQuery('');
  };

  // Remaining articles to display after hero (if not filtered)
  const displayArticles = isFiltered
    ? filteredArticles
    : filteredArticles.filter(
        (a) => a.id !== featuredArticle?.id
      );

  return (
    <div className="min-h-screen">
      {/* 14 Barangays Quick Navigation Bar */}
      <BarangayNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Active Filter Bar if user filtered */}
        {isFiltered && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-qc-blue flex items-center gap-1.5">
                <Filter className="w-4 h-4" /> Filtered by:
              </span>
              {selectedBarangay !== 'All Barangays' && (
                <span className="bg-white border border-blue-200 text-qc-blue font-bold px-2.5 py-1 rounded-md shadow-2xs">
                  Brgy. {selectedBarangay}
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="bg-white border border-blue-200 text-slate-800 font-bold px-2.5 py-1 rounded-md shadow-2xs">
                  {selectedCategory}
                </span>
              )}
              {searchQuery && (
                <span className="bg-white border border-blue-200 text-slate-700 italic px-2.5 py-1 rounded-md shadow-2xs">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              )}
              <span className="text-slate-500 font-medium">
                ({filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'} found)
              </span>
            </div>

            <button
              onClick={clearFilters}
              className="text-xs font-bold text-qc-blue hover:text-qc-blue-dark flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-blue-200 hover:border-qc-blue transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          </div>
        )}

        {/* Hero Section (Shown on default homepage view) */}
        {!isFiltered && <HeroFeatured />}

        {/* Main Content Layout: Stream + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article Stream (8 Cols) */}
          <section className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-qc-blue" />
                <h2 className="text-xl sm:text-2xl font-serif font-black tracking-tight text-slate-900 uppercase">
                  {isFiltered ? 'Matching District 5 Reports' : 'Latest Community Dispatches'}
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-medium font-sans">
                {displayArticles.length} articles
              </span>
            </div>

            {displayArticles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-900">
                  No articles found for the selected criteria
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  No news stories currently match &quot;{selectedBarangay}&quot; under &quot;{selectedCategory}&quot;. Try selecting &quot;All Barangays&quot; or clearing your search term.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-qc-blue text-white rounded-lg text-xs font-bold hover:bg-qc-blue-light transition inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  View All District 5 News
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {displayArticles.map((article, index) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    layout="standard"
                  />
                ))}
              </div>
            )}
          </section>

          {/* District 5 Live Sidebar (4 Cols) */}
          <div className="lg:col-span-4">
            <DistrictSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
