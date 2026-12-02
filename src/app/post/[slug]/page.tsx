import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/storage';
import { Clock, MapPin, ArrowLeft, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Article Not Found - QC News Now' };

  return {
    title: `${post.title} - QC News Now`,
    description: post.summary || post.title,
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-PH', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Bar Header */}
      <header className="bg-[#0B2545] text-white py-2.5 border-b border-[#134074]">
        <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00B4D8] hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to News Feed
          </Link>
          <Link href="/" className="flex items-center">
            <img
              src="/logo-white.png"
              alt="QC News Now"
              className="h-7 w-auto object-contain transition-opacity hover:opacity-90"
            />
          </Link>
        </div>
      </header>

      {/* Reader Container */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="bg-[#0B2545] text-white text-[10px] font-black px-2.5 py-0.5 rounded uppercase">
              {post.category}
            </span>
            {post.barangay && (
              <span className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00B4D8]" />
                Brgy. {post.barangay}
              </span>
            )}
            <span className="text-slate-400 font-mono text-[11px] flex items-center gap-1 ml-auto">
              <Clock className="w-3 h-3" />
              {formattedDate}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-[#0B2545] leading-tight">
            {post.title}
          </h1>

          {/* Summary */}
          {post.summary && (
            <p className="text-base sm:text-lg text-slate-600 font-sans italic border-l-4 border-[#00B4D8] pl-4 py-0.5">
              {post.summary}
            </p>
          )}

          {/* Cover Image */}
          {post.coverImage && (
            <div className="rounded-xl overflow-hidden max-h-96 bg-slate-100">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Social Embed Rendering */}
          {post.embedHtml && (
            <div className="my-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-2 flex justify-center">
              {post.embedHtml.includes('<iframe') ? (
                <div
                  className="w-full flex justify-center"
                  dangerouslySetInnerHTML={{ __html: post.embedHtml }}
                />
              ) : (
                <iframe
                  src={post.embedHtml}
                  className="w-full h-80 rounded"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}

          {/* Link Post External Action */}
          {post.sourceUrl && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">External Story Source</p>
                <p className="font-bold text-sm text-[#0B2545]">
                  {post.sourceName || 'Official Source'}
                </p>
              </div>
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#134074] hover:bg-[#0B2545] text-white text-xs font-bold rounded-lg transition"
              >
                <span>Read Full Story</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Full Content Body */}
          {post.content && (
            <div className="font-serif text-slate-800 text-base sm:text-lg leading-relaxed space-y-5 pt-2">
              {post.content.split(/\n\s*\n/).map((block, i) => {
                const trimmed = block.trim();
                const imgMatch = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
                if (imgMatch) {
                  const [, altText, imgUrl] = imgMatch;
                  return (
                    <figure key={i} className="my-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <img
                        src={imgUrl}
                        alt={altText || post.title}
                        className="w-full max-h-[540px] object-cover"
                      />
                      {altText && altText !== 'Photo' && (
                        <figcaption className="px-4 py-2 text-xs font-sans text-slate-500 italic bg-slate-50 border-t border-slate-100">
                          {altText}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return (
                  <p key={i} className="whitespace-pre-line">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          )}

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <Link
              href="/"
              className="text-xs font-bold text-[#134074] hover:text-[#00B4D8] transition"
            >
              &larr; Return to News Feed
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
