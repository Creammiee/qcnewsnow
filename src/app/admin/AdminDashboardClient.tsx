'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Post, PostType, Category, CATEGORIES } from '@/types/news';
import { createPostAction, deletePostAction, logoutAction } from '@/app/actions';
import {
  FileText,
  Link2,
  Share2,
  Zap,
  Trash2,
  LogOut,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  PlusCircle,
} from 'lucide-react';

interface Props {
  initialPosts: Post[];
}

export default function AdminDashboardClient({ initialPosts }: Props) {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [selectedType, setSelectedType] = useState<PostType>('article');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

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

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const formData = new FormData();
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
        setStatusMessage({
          type: 'success',
          text: `Article published successfully to the news feed!`,
        });
        // Reset form
        setTitle('');
        setSummary('');
        setContent('');
        setCoverImage('');
        setSourceUrl('');
        setSourceName('');
        setEmbedHtml('');
        router.refresh();
      } else {
        setStatusMessage({
          type: 'error',
          text: res.error || 'Failed to publish post.',
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Error occurred while saving.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, postTitle: string) => {
    if (!window.confirm(`Delete article: "${postTitle}"?`)) return;

    try {
      const res = await deletePostAction(id);
      if (res.success) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
        router.refresh();
      } else {
        alert(res.error || 'Could not delete article.');
      }
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleLogout = async () => {
    await logoutAction();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-16">
      {/* Top Admin Header */}
      <header className="bg-[#0B2545] text-white px-4 py-3.5 border-b border-[#134074]">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" title="Go to public news">
              <img
                src="/logo-white.png"
                alt="QC News Now"
                className="h-8 w-auto object-contain hover:opacity-90 transition"
              />
            </Link>
            <div className="border-l border-white/20 pl-3">
              <span className="text-xs font-bold text-white uppercase block leading-none">
                Newsroom Admin
              </span>
              <span className="text-[10px] text-[#00B4D8] font-mono leading-none">
                Authorized Editor Session
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 bg-[#134074] hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            >
              <span>View News</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 text-red-200 text-xs font-semibold rounded-lg transition flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Composer Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-serif font-black text-[#0B2545]">
                Publish New News Post
              </h2>
              <p className="text-xs text-slate-500">
                Posts are saved directly to local storage and update immediately in the news feed.
              </p>
            </div>
          </div>

          {/* Post Type Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            <button
              type="button"
              onClick={() => setSelectedType('article')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'article'
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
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
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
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
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Share2 className="w-4 h-4" />
              <span>Social Embed</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('quick')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                selectedType === 'quick'
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Quick Advisory</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handlePublish} className="space-y-4 text-xs font-sans">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Headline / Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Quezon City Engineering Completes Road Repair Along Quirino Hwy..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
              />
            </div>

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
                  placeholder="e.g. Novaliches Proper, Fairview, Greater Lagro, San Bartolome"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Short Summary / Deck (1-2 sentences)
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief summary that appears on the feed card..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
              />
            </div>

            {/* Link Post specific fields */}
            {selectedType === 'link' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-blue-50/60 rounded-xl border border-blue-200">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Source Link URL <span className="text-red-500">*</span>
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
                    Source Outlet / Authority Name
                  </label>
                  <input
                    type="text"
                    value={sourceName}
                    onChange={(e) => setSourceName(e.target.value)}
                    placeholder="e.g. Quezon City LGU, MMDA, DOTr"
                    className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
                  />
                </div>
              </div>
            )}

            {/* Embed specific field */}
            {selectedType === 'embed' && (
              <div className="p-3 bg-cyan-50/60 rounded-xl border border-cyan-200">
                <label className="block font-bold text-slate-700 mb-1">
                  Facebook, YouTube, or X Embed Code / URL <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={embedHtml}
                  onChange={(e) => setEmbedHtml(e.target.value)}
                  placeholder="Paste embed iframe (<iframe src=...>) or embed link..."
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Full article body */}
            {selectedType === 'article' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Full Article Body <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type the full news article here. Separate paragraphs with an empty line..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-serif text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Quick alert text */}
            {selectedType === 'quick' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Quick Advisory Note <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Short real-time notice or traffic advisory..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                />
              </div>
            )}

            {/* Optional cover image */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Featured Cover Image URL (optional)
              </label>
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://..."
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
              />
            </div>

            {/* Status alert message */}
            {statusMessage && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 bg-[#0B2545] hover:bg-[#134074] text-white font-bold rounded-xl transition text-xs shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <PlusCircle className="w-4 h-4 text-[#00B4D8]" />
              <span>{isSubmitting ? 'Saving to local storage...' : 'Publish Post Now'}</span>
            </button>
          </form>
        </div>

        {/* Existing Posts Manager */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-serif font-black text-[#0B2545]">
                Published Articles ({posts.length})
              </h2>
              <p className="text-xs text-slate-500">
                All posts stored locally in <code className="font-mono text-slate-700">src/data/posts.json</code>
              </p>
            </div>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs italic">
              No news articles published yet. Use the form above to add your first post!
            </div>
          ) : (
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
                      title="View Article"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id, p.title)}
                      className="p-1.5 text-red-500 hover:text-red-700 rounded hover:bg-red-50 transition"
                      title="Delete post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
