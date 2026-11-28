'use client';

import React from 'react';
import { Article } from '@/types/news';
import { useNews } from '@/context/NewsContext';
import { Clock, Eye, AlertCircle, ArrowUpRight } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  layout?: 'standard' | 'compact' | 'horizontal';
}

export default function ArticleCard({ article, layout = 'standard' }: ArticleCardProps) {
  const { setActiveArticle } = useNews();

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

  if (layout === 'horizontal') {
    return (
      <div
        onClick={() => setActiveArticle(article)}
        className="group cursor-pointer bg-white rounded-xl border border-slate-200 hover:border-qc-blue hover:shadow-md transition-all p-4 flex flex-col sm:flex-row gap-4 items-start"
      >
        <div className="relative w-full sm:w-48 h-36 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${article.imageUrl})` }}
          />
          <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {article.barangay}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold text-qc-blue uppercase tracking-wider">
                {article.category}
              </span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-[11px] text-slate-500 font-sans">
                {formatDate(article.publishedAt)}
              </span>
            </div>

            <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-qc-blue transition-colors line-clamp-2 mb-2 leading-snug">
              {article.title}
            </h3>

            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans mb-3">
              {article.summary}
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
            <span className="font-medium text-slate-700">By {article.author}</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1 font-semibold text-qc-blue group-hover:translate-x-0.5 transition-transform">
                Read story <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Card Layout
  return (
    <div
      onClick={() => setActiveArticle(article)}
      className="group cursor-pointer bg-white rounded-xl border border-slate-200 hover:border-qc-blue hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden h-full"
    >
      {/* Article Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${article.imageUrl})` }}
        />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="bg-qc-blue text-white text-[11px] font-semibold px-2.5 py-0.5 rounded shadow-sm">
            {article.barangay}
          </span>
          {article.isBreaking && (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1 animate-pulse">
              <AlertCircle className="w-3 h-3" />
              Alert
            </span>
          )}
        </div>

        <span className="absolute bottom-3 right-3 bg-slate-900/80 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-xs">
          {article.readTime}
        </span>
      </div>

      {/* Article Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] mb-2 font-medium">
            <span className="text-qc-blue font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-slate-400">{formatDate(article.publishedAt)}</span>
          </div>

          <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-qc-blue transition-colors line-clamp-2 leading-snug mb-2.5">
            {article.title}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans mb-4">
            {article.summary}
          </p>
        </div>

        {/* Card Footer Byline */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="truncate pr-2">
            <span className="font-medium text-slate-800 block truncate">{article.author}</span>
            <span className="text-[10px] text-slate-400 block truncate">{article.authorRole}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 flex-shrink-0">
            <Eye className="w-3.5 h-3.5" />
            <span className="text-[11px] font-mono">{article.views}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
