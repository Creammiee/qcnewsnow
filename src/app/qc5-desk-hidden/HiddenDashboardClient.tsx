'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Post, PostType, Category, CATEGORIES } from '@/types/news';
import { createPostAction, deletePostAction, logoutAction, updatePostDateAction } from '@/app/actions';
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
  BarChart3,
  MapPin,
  Radio,
  Image as ImageIcon,
  Eye,
  Calendar,
  Clock,
} from 'lucide-react';

interface Props {
  initialPosts: Post[];
}

const PRESET_IMAGES = [
  {
    name: 'MRT / Quirino Hwy',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Commonwealth Traffic',
    url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Hospital / Health',
    url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'River / Flood Sensor',
    url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'City Hall / Office',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function HiddenDashboardClient({ initialPosts }: Props) {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  React.useEffect(() => {
    setPosts(initialPosts);
  }, [initialPosts]);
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
  const [customDate, setCustomDate] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [embedHtml, setEmbedHtml] = useState('');

  // Editing Existing Post Dates
  const [editingDatePostId, setEditingDatePostId] = useState<string | null>(null);
  const [editingDateValue, setEditingDateValue] = useState('');
  const [isSavingDate, setIsSavingDate] = useState(false);

  // Metrics
  const totalCount = posts.length;
  const d5Count = posts.filter((p) => p.category === 'District 5').length;
  const trafficCount = posts.filter((p) => p.category === 'Traffic').length;
  const cityHallCount = posts.filter((p) => p.category === 'City Hall').length;

  const startEditingDate = (post: Post) => {
    setEditingDatePostId(post.id);
    const d = new Date(post.createdAt);
    const pad = (n: number) => String(n).padStart(2, '0');
    const localIso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    setEditingDateValue(localIso);
  };

  const handleSaveDate = async (postId: string) => {
    if (!editingDateValue) return;
    setIsSavingDate(true);
    try {
      const res = await updatePostDateAction(postId, editingDateValue);
      if (res.success && res.post) {
        setPosts((prev) => {
          const next = prev.map((p) => (p.id === postId ? (res.post as Post) : p));
          return next.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        setEditingDatePostId(null);
        setStatusMessage({
          type: 'success',
          text: 'Article publication date updated successfully!',
        });
        router.refresh();
      } else {
        alert(res.error || 'Failed to update publication date.');
      }
    } catch (err: any) {
      alert(err?.message || 'Error occurred while updating date.');
    } finally {
      setIsSavingDate(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const formData = new FormData();
    formData.append('type', selectedType);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('barangay', barangay);
    if (customDate) {
      formData.append('customDate', customDate);
    }
    formData.append('summary', summary);
    formData.append('content', content);
    formData.append('coverImage', coverImage);
    formData.append('sourceUrl', sourceUrl);
    formData.append('sourceName', sourceName);
    formData.append('embedHtml', embedHtml);

    try {
      const res = await createPostAction(formData);
      if (res.success) {
        if (res.post) {
          setPosts((prev) => {
            const next = [res.post as Post, ...prev.filter((p) => p.id !== res.post?.id)];
            return next.sort(
              (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          });
        }
        setStatusMessage({
          type: 'success',
          text: `Post published successfully! It is now live on the public feed.`,
        });
        // Reset form
        setTitle('');
        setCustomDate('');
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
    if (!window.confirm(`Are you sure you want to delete this article?\n\n"${postTitle}"`)) return;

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
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20">
      {/* Top Newsroom Masthead Header */}
      <header className="bg-slate-900 text-white border-b-2 border-cyan-500 shadow-lg sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Bureau Info */}
          <div className="flex items-center gap-3">
            <Link href="/" title="Go to public news">
              <img
                src="/logo-white.png"
                alt="QC News Now"
                className="h-9 w-auto object-contain hover:opacity-90 transition"
              />
            </Link>
            <div className="border-l border-slate-700 pl-3 hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                  <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                  Hidden Operations Desk
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  &bull; District 5 Newsroom
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg border border-slate-700 transition flex items-center gap-1.5 shadow-xs"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span>View Public Feed</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-red-950/90 hover:bg-red-900 text-red-200 text-xs font-bold rounded-lg border border-red-800 transition flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Newsroom Metric Counters */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-blue-700" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Articles</p>
              <p className="text-2xl font-black text-slate-900 leading-tight">{totalCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District 5</p>
              <p className="text-2xl font-black text-slate-900 leading-tight">{d5Count}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Traffic & Alerts</p>
              <p className="text-2xl font-black text-slate-900 leading-tight">{trafficCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-5 h-5 text-purple-700" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">City Hall Posts</p>
              <p className="text-2xl font-black text-slate-900 leading-tight">{cityHallCount}</p>
            </div>
          </div>
        </section>

        {/* Main Post Publisher Card */}
        <section className="bg-white rounded-2xl border border-slate-300 shadow-md p-6 sm:p-8">
          <div className="border-b border-slate-200 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-6 bg-blue-700 rounded-sm"></span>
              <h2 className="text-xl font-serif font-black text-slate-900">
                Compose & Publish News
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Select a post format below. Articles are saved locally to <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-mono text-[11px]">src/data/posts.json</code> and appear immediately in the feed.
            </p>
          </div>

          {/* Form Type Tab Switcher */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
            <button
              type="button"
              onClick={() => setSelectedType('article')}
              className={`p-3.5 rounded-xl border-2 text-xs font-bold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                selectedType === 'article'
                  ? 'bg-blue-900 text-white border-blue-900 shadow-md ring-2 ring-blue-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <FileText className={`w-5 h-5 ${selectedType === 'article' ? 'text-cyan-400' : 'text-blue-600'}`} />
              <span>Full Article</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('link')}
              className={`p-3.5 rounded-xl border-2 text-xs font-bold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                selectedType === 'link'
                  ? 'bg-sky-900 text-white border-sky-900 shadow-md ring-2 ring-sky-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <Link2 className={`w-5 h-5 ${selectedType === 'link' ? 'text-cyan-400' : 'text-sky-600'}`} />
              <span>Link Post</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('embed')}
              className={`p-3.5 rounded-xl border-2 text-xs font-bold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                selectedType === 'embed'
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-md ring-2 ring-indigo-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <Share2 className={`w-5 h-5 ${selectedType === 'embed' ? 'text-cyan-400' : 'text-indigo-600'}`} />
              <span>Facebook / Video</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedType('quick')}
              className={`p-3.5 rounded-xl border-2 text-xs font-bold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                selectedType === 'quick'
                  ? 'bg-amber-900 text-white border-amber-900 shadow-md ring-2 ring-amber-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <Zap className={`w-5 h-5 ${selectedType === 'quick' ? 'text-amber-300' : 'text-amber-600'}`} />
              <span>Quick Advisory</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handlePublish} className="space-y-4 text-xs font-sans">
            {/* Headline */}
            <div className="space-y-1">
              <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                Headline / Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Novaliches District Center Extends Night Counters to 8 PM..."
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            {/* Category, Barangay, and Publication Date */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="space-y-1">
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Barangay / Coverage Area
                </label>
                <input
                  type="text"
                  value={barangay}
                  onChange={(e) => setBarangay(e.target.value)}
                  placeholder="e.g. Novaliches Proper, Fairview"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-blue-700" />
                    <span>Publish Date/Time</span>
                  </span>
                  <span className="text-slate-400 font-normal lowercase">(default: now)</span>
                </label>
                <input
                  type="datetime-local"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Summary Deck */}
            <div className="space-y-1">
              <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                Summary Deck (1-2 sentences shown on card)
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief excerpt that summarizes the story..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Format specific: Link Post */}
            {selectedType === 'link' && (
              <div className="p-4 bg-sky-50 border border-sky-200 rounded-xl space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-sky-950 mb-1 text-[11px]">
                      Source Target URL <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={sourceUrl}
                      onChange={(e) => setSourceUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full p-2 bg-white border border-sky-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-sky-950 mb-1 text-[11px]">
                      Source Publisher / Authority Name
                    </label>
                    <input
                      type="text"
                      value={sourceName}
                      onChange={(e) => setSourceName(e.target.value)}
                      placeholder="e.g. Quezon City LGU, MMDA, DOTr"
                      className="w-full p-2 bg-white border border-sky-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Format specific: Video / Facebook Post */}
            {selectedType === 'embed' && (
              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl space-y-2">
                <label className="block font-bold text-indigo-950 text-[11px]">
                  Facebook Video / Reel link or YouTube link <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={embedHtml}
                  onChange={(e) => setEmbedHtml(e.target.value)}
                  placeholder="Paste Facebook link (https://www.facebook.com/reel/...) or YouTube link"
                  className="w-full p-2.5 bg-white border border-indigo-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <p className="text-[10px] text-indigo-700">
                  You can paste direct Facebook Reels, Facebook Video URLs, or YouTube links. They will automatically format into a clean player.
                </p>
              </div>
            )}

            {/* Format specific: Full Article */}
            {selectedType === 'article' && (
              <div className="space-y-1">
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Full Article Body <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows={7}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type the full news article here. Separate paragraphs with an empty line..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-serif text-slate-900 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                <p className="text-[10px] text-slate-500">
                  Tip: Press Enter twice between paragraphs to automatically structure the reader view.
                </p>
              </div>
            )}

            {/* Format specific: Quick Advisory */}
            {selectedType === 'quick' && (
              <div className="space-y-1">
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Advisory Text <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Short real-time notice, flood alert, or road closure..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
                />
              </div>
            )}

            {/* Featured Image input + Presets */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                  Featured Image URL (optional)
                </label>
                <span className="text-[10px] text-slate-500">Paste URL or click a local preset below:</span>
              </div>

              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://..."
                className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />

              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] font-semibold text-slate-500 self-center">Presets:</span>
                {PRESET_IMAGES.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setCoverImage(preset.url)}
                    className="text-[10px] font-medium px-2 py-0.5 rounded bg-white border border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-700 transition cursor-pointer"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Status alerts */}
            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 font-medium ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : 'bg-red-100 text-red-900 border border-red-300'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-700 flex-shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Submit button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-6 bg-slate-900 hover:bg-blue-900 text-white font-black rounded-xl transition text-sm shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer active:scale-98"
              >
                <PlusCircle className="w-4 h-4 text-cyan-400" />
                <span>{isSubmitting ? 'Publishing to Local Storage...' : 'Publish Article to News Feed'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Published Posts Registry */}
        <section className="bg-white rounded-2xl border border-slate-300 shadow-md p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-lg font-serif font-black text-slate-900">
                Published Articles Archive ({posts.length})
              </h2>
              <p className="text-xs text-slate-500">
                All posts stored locally on disk in <code className="font-mono text-slate-700 font-bold">src/data/posts.json</code>
              </p>
            </div>
          </div>

          {posts.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 space-y-2">
              <p className="text-sm font-bold text-slate-700">No articles currently in local storage.</p>
              <p className="text-xs text-slate-500">
                Use the form above to compose and publish your first article.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {posts.map((p) => {
                let badgeColor = 'bg-blue-100 text-blue-900';
                if (p.category === 'Traffic') badgeColor = 'bg-amber-100 text-amber-900';
                if (p.category === 'City Hall') badgeColor = 'bg-purple-100 text-purple-900';
                if (p.category === 'District 5') badgeColor = 'bg-emerald-100 text-emerald-900';

                return (
                  <div key={p.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 p-2 rounded-lg transition">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${badgeColor}`}>
                          {p.category}
                        </span>
                        {p.type === 'embed' && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                            Video
                          </span>
                        )}
                        {p.barangay && (
                          <span className="text-[11px] text-slate-500 font-medium">
                            &bull; Brgy. {p.barangay}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif font-black text-base text-slate-900 line-clamp-1">
                        {p.title}
                      </h3>

                      <div className="text-[11px] text-slate-500 font-mono mt-1 flex flex-wrap items-center gap-2">
                        <span>slug: /{p.slug}</span>
                        <span>&bull;</span>
                        <span className="font-sans font-medium text-slate-700 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {new Date(p.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}{' '}
                          at{' '}
                          {new Date(p.createdAt).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <button
                          type="button"
                          onClick={() => startEditingDate(p)}
                          className="ml-1 px-2 py-0.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded text-[10px] font-bold font-sans flex items-center gap-1 transition cursor-pointer"
                          title="Change publication date or time"
                        >
                          <Calendar className="w-2.5 h-2.5" />
                          <span>Edit Date</span>
                        </button>
                      </div>

                      {/* Inline Date Editor */}
                      {editingDatePostId === p.id && (
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-xl flex flex-wrap items-center gap-2.5 shadow-xs">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-950">
                            <Clock className="w-3.5 h-3.5 text-blue-700" />
                            <span>Set Publication Date:</span>
                          </div>
                          <input
                            type="datetime-local"
                            value={editingDateValue}
                            onChange={(e) => setEditingDateValue(e.target.value)}
                            className="p-1.5 bg-white border border-blue-300 rounded-lg text-xs text-slate-800 font-sans focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <button
                            type="button"
                            disabled={isSavingDate}
                            onClick={() => handleSaveDate(p.id)}
                            className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer disabled:opacity-50 transition"
                          >
                            {isSavingDate ? 'Saving...' : 'Save Date'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingDatePostId(null)}
                            className="px-2.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-center">
                      <Link
                        href={`/post/${p.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-300 transition flex items-center gap-1"
                        title="View Live Article"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-600" />
                        <span>View</span>
                      </Link>

                      <button
                        onClick={() => handleDelete(p.id, p.title)}
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold rounded-lg border border-red-200 hover:border-red-600 transition flex items-center gap-1 cursor-pointer"
                        title="Delete from local storage"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
