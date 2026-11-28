'use client';

import React from 'react';
import Link from 'next/link';
import { Post } from '@/types/news';
import { ExternalLink, Clock, MapPin, ArrowRight } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Type 1: Link Post
  if (post.type === 'link') {
    return (
      <article className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-5 shadow-xs transition-all">
        <div className="flex items-center justify-between gap-2 mb-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="bg-[#134074] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              {post.category}
            </span>
            {post.barangay && (
              <span className="text-slate-500 font-medium flex items-center gap-0.5 text-[11px]">
                <MapPin className="w-3 h-3 text-[#00B4D8]" />
                {post.barangay}
              </span>
            )}
          </div>
          <span className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
            <Clock className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>

        <Link href={`/post/${post.slug}`}>
          <h2 className="text-lg sm:text-xl font-serif font-black text-[#0B2545] hover:text-[#134074] leading-snug mb-2">
            {post.title}
          </h2>
        </Link>

        {post.summary && (
          <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
            {post.summary}
          </p>
        )}

        {post.coverImage && (
          <Link href={`/post/${post.slug}`} className="block rounded-lg overflow-hidden mb-3 max-h-64 bg-slate-100">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover hover:scale-101 transition duration-300" />
          </Link>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-[11px] text-slate-500 font-medium">
            Source: <strong className="text-slate-700">{post.sourceName || 'Official Source'}</strong>
          </span>
          {post.sourceUrl && (
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#134074] hover:bg-[#0B2545] text-white text-xs font-bold rounded-lg transition"
            >
              <span>Read Full Story</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </article>
    );
  }

  // Type 2: Facebook / YouTube / Social Media Post (Clean, Professional Media Article)
  if (post.type === 'embed') {
    return (
      <article className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-5 shadow-xs transition-all">
        <div className="flex items-center justify-between gap-2 mb-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="bg-[#0B2545] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
              {post.category}
            </span>
            {post.barangay && (
              <span className="text-slate-600 font-medium text-[11px] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00B4D8]" />
                {post.barangay}
              </span>
            )}
          </div>
          <span className="text-slate-400 text-[11px] font-mono">{formattedDate}</span>
        </div>

        <Link href={`/post/${post.slug}`}>
          <h2 className="text-xl sm:text-2xl font-serif font-black text-[#0B2545] hover:text-[#134074] transition-colors leading-snug mb-2">
            {post.title}
          </h2>
        </Link>

        {post.summary && (
          <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed font-sans">
            {post.summary}
          </p>
        )}

        {/* Embedded Video / Media Container */}
        {post.embedHtml && (
          <div className="my-3 rounded-xl overflow-hidden border border-slate-200 bg-slate-900/5 p-1 flex justify-center shadow-inner">
            {post.embedHtml.includes('<iframe') ? (
              <div
                className="w-full flex justify-center"
                dangerouslySetInnerHTML={{ __html: post.embedHtml }}
              />
            ) : (
              <iframe
                src={post.embedHtml}
                className="w-full h-72 sm:h-80 rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        )}

        <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100">
          <span className="text-slate-400 text-[11px]">District 5 Newsroom</span>
          <Link
            href={`/post/${post.slug}`}
            className="font-bold text-[#134074] hover:text-[#00B4D8] transition text-xs flex items-center gap-1"
          >
            <span>Read Full Coverage</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </article>
    );
  }

  // Type 3: Quick Advisory / Notice
  if (post.type === 'quick') {
    return (
      <article className="bg-white rounded-xl border-l-4 border-l-[#134074] border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="bg-[#134074] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
              {post.category}
            </span>
            {post.barangay && (
              <span className="text-slate-600 font-medium text-[11px] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00B4D8]" />
                {post.barangay}
              </span>
            )}
          </div>
          <span className="text-slate-400 text-[11px] font-mono">{formattedDate}</span>
        </div>

        <Link href={`/post/${post.slug}`}>
          <h3 className="text-base sm:text-lg font-serif font-black text-[#0B2545] hover:text-[#134074] transition mb-1.5 leading-snug">
            {post.title}
          </h3>
        </Link>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
          {post.content || post.summary}
        </p>

        {post.coverImage && (
          <div className="mt-3 rounded-lg overflow-hidden max-h-56 bg-slate-100">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
      </article>
    );
  }

  // Type 4: Standard Full Article
  return (
    <article className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-5 shadow-xs transition-all">
      <div className="flex items-center justify-between gap-2 mb-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-[#0B2545] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
            {post.category}
          </span>
          {post.barangay && (
            <span className="text-slate-600 font-medium text-[11px] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#00B4D8]" />
              {post.barangay}
            </span>
          )}
        </div>
        <span className="text-slate-400 text-[11px] font-mono">{formattedDate}</span>
      </div>

      <Link href={`/post/${post.slug}`}>
        <h2 className="text-xl sm:text-2xl font-serif font-black text-[#0B2545] hover:text-[#134074] transition-colors leading-snug mb-2.5">
          {post.title}
        </h2>
      </Link>

      {post.coverImage && (
        <Link href={`/post/${post.slug}`} className="block rounded-lg overflow-hidden mb-3 max-h-72 bg-slate-100">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover hover:scale-101 transition duration-300" />
        </Link>
      )}

      {post.summary && (
        <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-3 font-sans">
          {post.summary}
        </p>
      )}

      <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100">
        <span className="text-slate-400 text-[11px]">District 5 Newsroom</span>
        <Link
          href={`/post/${post.slug}`}
          className="font-bold text-[#134074] hover:text-[#00B4D8] transition text-xs flex items-center gap-1"
        >
          <span>Read Full Article</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </article>
  );
}
