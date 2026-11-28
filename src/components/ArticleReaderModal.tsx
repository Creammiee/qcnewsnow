'use client';

import React, { useEffect, useState } from 'react';
import { useNews } from '@/context/NewsContext';
import {
  X,
  Clock,
  Eye,
  Share2,
  Bookmark,
  Heart,
  Check,
  MapPin,
  Calendar,
  AlertCircle,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export default function ArticleReaderModal() {
  const { activeArticle, setActiveArticle, articles, incrementViews } = useNews();
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Increment view on open
  useEffect(() => {
    if (activeArticle) {
      incrementViews(activeArticle.id);
    }
  }, [activeArticle?.id]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveArticle]);

  if (!activeArticle) return null;

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-PH', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Find related articles (same barangay or category, excluding current)
  const relatedArticles = articles
    .filter(
      (a) =>
        a.id !== activeArticle.id &&
        a.status === 'published' &&
        (a.barangay === activeArticle.barangay || a.category === activeArticle.category)
    )
    .slice(0, 3);

  // Split content by paragraphs
  const paragraphs = activeArticle.content.split('\n\n');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-4xl w-full my-auto shadow-2xl overflow-hidden border border-slate-200 flex flex-col relative max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header Bar */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-3.5 flex items-center justify-between z-20">
          <div className="flex items-center gap-2 text-xs">
            <span className="bg-qc-gold text-slate-950 font-black px-2 py-0.5 rounded uppercase tracking-wider text-[10px]">
              {activeArticle.category}
            </span>
            <span className="text-slate-400">&bull;</span>
            <span className="text-slate-600 font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-qc-blue" />
              Barangay {activeArticle.barangay}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Share */}
            <button
              onClick={handleCopyLink}
              title="Copy link to article"
              className="p-2 text-slate-600 hover:text-qc-blue hover:bg-slate-100 rounded-lg transition"
            >
              {copied ? (
                <span className="text-xs text-emerald-600 flex items-center gap-1 font-semibold">
                  <Check className="w-4 h-4" /> Copied
                </span>
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>

            {/* Like */}
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-lg transition ${
                liked ? 'text-red-600 bg-red-50' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
            </button>

            {/* Close */}
            <button
              onClick={() => setActiveArticle(null)}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
              aria-label="Close article modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Reader Body */}
        <div className="overflow-y-auto px-6 sm:px-10 py-6 space-y-6">
          {/* Article Header */}
          <div className="space-y-4">
            {activeArticle.isBreaking && (
              <div className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                <AlertCircle className="w-3.5 h-3.5" />
                Breaking News Advisory
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-slate-900 leading-tight">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed italic border-l-4 border-qc-gold pl-4 py-1">
              {activeArticle.summary}
            </p>

            {/* Byline and Stats */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-qc-blue text-white flex items-center justify-center font-bold text-sm">
                  {activeArticle.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{activeArticle.author}</p>
                  <p className="text-[11px] text-slate-500">{activeArticle.authorRole}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {formatDate(activeArticle.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {activeArticle.readTime}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  {activeArticle.views} views
                </span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          {activeArticle.imageUrl && (
            <div className="space-y-2">
              <div className="rounded-xl overflow-hidden max-h-[460px] bg-slate-100 shadow-inner">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {activeArticle.imageCaption && (
                <p className="text-xs text-slate-500 italic text-center">
                  Photo: {activeArticle.imageCaption}
                </p>
              )}
            </div>
          )}

          {/* Full Text Story Content */}
          <div className="prose prose-slate max-w-none text-slate-800 font-serif leading-relaxed text-base sm:text-lg space-y-5">
            {paragraphs.map((para, i) => (
              <p key={i} className="leading-relaxed whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          {/* Tags */}
          {activeArticle.tags && activeArticle.tags.length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Tags:
                </span>
                {activeArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md transition font-sans"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Social Share Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-bold text-slate-900">Share this District 5 story</p>
              <p className="text-slate-500">Keep fellow QCitizens informed and vigilant</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="px-3 py-1.5 bg-qc-blue text-white rounded-lg font-semibold hover:bg-qc-blue-light transition flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Related Articles in District 5 */}
          {relatedArticles.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="font-serif font-black text-xl text-slate-900 mb-4">
                Related District 5 Stories
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedArticles.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => setActiveArticle(rel)}
                    className="group cursor-pointer bg-slate-50 border border-slate-200 hover:border-qc-blue rounded-xl p-3.5 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1.5 font-sans">
                        <span className="font-bold text-qc-blue">{rel.barangay}</span>
                        <span>{rel.category}</span>
                      </div>
                      <h4 className="font-serif font-bold text-sm text-slate-900 group-hover:text-qc-blue line-clamp-2 leading-snug">
                        {rel.title}
                      </h4>
                    </div>
                    <div className="text-[11px] text-qc-blue font-semibold mt-3 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Read <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
