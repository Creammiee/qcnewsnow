'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Post, PostType, Category, CATEGORIES } from '@/types/news';
import { getPosts } from '@/lib/supabase';
import { createPostAction, deletePostAction } from '@/app/actions';
import {
  FileText,
  Link2,
  Share2,
  Zap,
  Trash2,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';

export default function HiddenAdminPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedType, setSelectedType] = useState<PostType>('article');
  const [secretKey, setSecretKey] = useState('qc5-desk-secret-key-2026');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('District 5');
  const [barangay, setBarangay] = useState('Novaliches Proper');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [embedHtml, setEmbedHtml] = useState('');

  // Load existing posts
  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  useEffect(() => {
    loadPosts();
    const savedKey = localStorage.getItem('qc5_secret_key');
    if (savedKey) setSecretKey(savedKey);
  }, []);

  const handleKeyChange = (val: string) => {
    setSecretKey(val);
    localStorage.setItem('qc5_secret_key', val);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const formData = new FormData();
    formData.append('secretKey', secretKey);
    formData.append('type', selectedType);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('barangay', barangay);
    formData.append('summary', summary);
    formData.append('content', content);
    formData.append('coverImage', coverImage);
    formData.append('sourceUrl', sourceUrl);
    formData.append('sourceName', sourceName);
    formData.append('embedHtml', embedHtml);

    try {
      const res = await createPostAction(formData);
      if (res.success) {
        setStatusMessage({ type: 'success', text: `Published successfully! Slug: ${res.slug}` });
        // Reset form
        setTitle('');
        setSummary('');
        setContent('');
        setCoverImage('');
        setSourceUrl('');
        setSourceName('');
        setEmbedHtml('');
        await loadPosts();
      } else {
        setStatusMessage({ type: 'error', text: res.error || 'Failed to publish.' });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err?.message || 'Error publishing post.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this post from the feed?')) return;
    try {
      const res = await deletePostAction(id, secretKey);
      if (res.success) {
        await loadPosts();
      } else {
        alert(res.error || 'Could not delete');
      }
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-16">
      {/* Top Header */}
      <div className="bg-[#0B2545] text-white px-4 py-3.5 border-b border-[#134074]">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img
                src="/logo-white.png"
                alt="QC News Now Logo"
                className="h-8 w-auto object-contain hover:opacity-90 transition"
              />
            </Link>
            <div className="border-l border-white/20 pl-3">
              <div className="flex items-center gap-2">
                <span className="bg-[#00B4D8] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  Hidden Desk
                </span>
                <span className="text-xs text-slate-300">Unlinked Operations Route</span>
              </div>
              <h1 className="text-sm font-semibold text-white mt-0.5">
                Newsroom Publisher & Manager
              </h1>
            </div>
          </div>

          <Link
            href="/"
            className="text-xs font-bold text-[#00B4D8] hover:text-white transition flex items-center gap-1"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Admin Secret Key Info */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <ShieldAlert className="w-4 h-4 text-[#00B4D8] flex-shrink-0" />
            <span>
              <strong>Operations Key:</strong> Authorizes Server Actions without a login screen.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={secretKey}
              onChange={(e) => handleKeyChange(e.target.value)}
              className="px-2.5 py-1 bg-slate-50 border border-slate-300 rounded font-mono text-xs w-48 focus:ring-1 focus:ring-[#00B4D8] focus:outline-none"
              title="Admin Secret Key"
            />
          </div>
        </div>

        {/* Post Publisher Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-serif font-black text-[#0B2545] mb-4">
            Publish New Content
          </h2>

          {/* Post Type Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            <button
              type="button"
              onClick={() => setSelectedType('article')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'article'
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Full Article</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('link')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'link'
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Link2 className="w-4 h-4" />
              <span>Link Post</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('embed')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'embed'
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Share2 className="w-4 h-4" />
              <span>FB / Social Embed</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('quick')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'quick'
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Quick Update</span>
            </button>
          </div>

          {/* Publisher Form */}
          <form onSubmit={handlePublish} className="space-y-4 text-xs">
            {/* Title */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Headline / Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. MRT-7 Quirino Station Update..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
              />
            </div>

            {/* Category & Barangay */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Barangay / Area</label>
                <input
                  type="text"
                  value={barangay}
                  onChange={(e) => setBarangay(e.target.value)}
                  placeholder="e.g. Fairview, Novaliches Proper, Lagro"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            </div>

            {/* Summary / Note */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Short Summary / Note
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="1-2 sentences summarizing the update..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
              />
            </div>

            {/* Type-Specific: Link Post */}
            {selectedType === 'link' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-blue-50/60 rounded-xl border border-blue-200">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Source URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Source Name Badge
                  </label>
                  <input
                    type="text"
                    value={sourceName}
                    onChange={(e) => setSourceName(e.target.value)}
                    placeholder="e.g. QC Government, MMDA"
                    className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
                  />
                </div>
              </div>
            )}

            {/* Type-Specific: Social Embed */}
            {selectedType === 'embed' && (
              <div className="p-3 bg-cyan-50/60 rounded-xl border border-cyan-200 space-y-1">
                <label className="block font-bold text-slate-700 mb-1">
                  Facebook / YouTube / X Embed Code or URL <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={embedHtml}
                  onChange={(e) => setEmbedHtml(e.target.value)}
                  placeholder="Paste iframe code (<iframe src=...>) or embed URL..."
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Type-Specific: Article Content */}
            {selectedType === 'article' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Full Article Body (Markdown or Paragraphs) <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write the full news story here..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm font-serif text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Type-Specific: Quick Alert Body */}
            {selectedType === 'quick' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Quick Advisory Text <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Brief traffic or weather notice..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Optional Cover Image */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Cover Image URL (optional)
              </label>
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
              />
            </div>

            {/* Feedback message */}
            {statusMessage && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 bg-[#0B2545] hover:bg-[#134074] text-white font-bold rounded-xl transition text-xs shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Publishing...' : 'Publish to Feed'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Existing Posts Manager */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-serif font-black text-[#0B2545]">
              Published Posts ({posts.length})
            </h2>
            <button
              onClick={loadPosts}
              className="text-xs text-[#00B4D8] font-bold hover:underline"
            >
              Refresh List
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {posts.map((p) => (
              <div key={p.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 text-[10px]">
                    <span className="font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                      {p.type}
                    </span>
                    <span className="text-[#134074] font-semibold">{p.category}</span>
                    {p.barangay && <span className="text-slate-400">&bull; {p.barangay}</span>}
                  </div>
                  <h3 className="font-serif font-bold text-sm text-slate-900 truncate">
                    {p.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    /{p.slug} &bull; {new Date(p.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/post/${p.slug}`}
                    target="_blank"
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100 transition"
                    title="View"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-1.5 text-red-500 hover:text-red-700 rounded hover:bg-red-50 transition"
                    title="Delete post"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
