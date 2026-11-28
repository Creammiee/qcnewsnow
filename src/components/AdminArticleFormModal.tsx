'use client';

import React, { useState, useEffect } from 'react';
import { Article, Barangay, Category, D5_BARANGAYS, CATEGORIES } from '@/types/news';
import { useNews } from '@/context/NewsContext';
import {
  X,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Eye,
  FileEdit,
  Sparkles,
} from 'lucide-react';

interface AdminArticleFormModalProps {
  articleToEdit?: Article | null;
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_IMAGES = [
  {
    label: 'MRT / Quirino Hwy Traffic',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Hospital / Health Center',
    url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'River / Public Works',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'School / University',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Community / Bazaar',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'City Hall / Office',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function AdminArticleFormModal({
  articleToEdit,
  isOpen,
  onClose,
}: AdminArticleFormModalProps) {
  const { addArticle, updateArticle } = useNews();

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('Community & Barangay');
  const [barangay, setBarangay] = useState<Barangay>('Novaliches Proper');
  const [author, setAuthor] = useState('Staff Reporter');
  const [authorRole] = useState('QC D5 News Desk');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [imageCaption, setImageCaption] = useState('');
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [tagsStr, setTagsStr] = useState('Quezon City, Novaliches');
  const [readTime, setReadTime] = useState('3 min read');

  useEffect(() => {
    if (articleToEdit) {
      setTitle(articleToEdit.title);
      setSlug(articleToEdit.slug);
      setSummary(articleToEdit.summary);
      setContent(articleToEdit.content);
      setCategory(articleToEdit.category);
      setBarangay(articleToEdit.barangay);
      setAuthor(articleToEdit.author);
      setImageUrl(articleToEdit.imageUrl);
      setImageCaption(articleToEdit.imageCaption || '');
      setIsBreaking(articleToEdit.isBreaking || false);
      setIsFeatured(articleToEdit.isFeatured || false);
      setStatus(articleToEdit.status);
      setTagsStr(articleToEdit.tags.join(', '));
      setReadTime(articleToEdit.readTime || '3 min read');
    } else {
      // Default clean state
      setTitle('');
      setSlug('');
      setSummary('');
      setContent('');
      setCategory('Community & Barangay');
      setBarangay('Novaliches Proper');
      setAuthor('QC D5 Reporter');
      setImageUrl(PRESET_IMAGES[0].url);
      setImageCaption('');
      setIsBreaking(false);
      setIsFeatured(false);
      setStatus('published');
      setTagsStr('District 5, Novaliches, QC');
      setReadTime('3 min read');
    }
  }, [articleToEdit, isOpen]);

  // Auto-generate slug when title changes (if new article)
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!articleToEdit) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generatedSlug);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Please fill out the article title and content.');
      return;
    }

    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const articleData = {
      title,
      slug: slug || 'd5-article',
      summary: summary || title,
      content,
      category,
      barangay,
      author: author || 'QC D5 Reporter',
      authorRole,
      publishedAt: articleToEdit?.publishedAt || new Date().toISOString(),
      imageUrl: imageUrl || PRESET_IMAGES[0].url,
      imageCaption,
      isBreaking,
      isFeatured,
      status,
      readTime: readTime || '3 min read',
      tags,
    };

    if (articleToEdit) {
      updateArticle(articleToEdit.id, articleData);
    } else {
      addArticle(articleData);
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-auto shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[94vh]">
        {/* Header Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold text-qc-gold uppercase tracking-wider block">
              Editorial CMS &bull; QC District 5
            </span>
            <h2 className="text-lg font-serif font-bold text-white">
              {articleToEdit ? 'Edit District 5 Article' : 'Compose New District 5 Article'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Tab switch */}
            <div className="bg-slate-800 p-0.5 rounded-lg flex items-center text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={`px-3 py-1 rounded-md font-medium flex items-center gap-1.5 transition ${
                  activeTab === 'edit'
                    ? 'bg-qc-blue text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileEdit className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-md font-medium flex items-center gap-1.5 transition ${
                  activeTab === 'preview'
                    ? 'bg-qc-blue text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {activeTab === 'edit' ? (
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5 text-xs font-sans">
            {/* Title & Slug */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Headline / Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Novaliches District Center Expands Night Counters..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-qc-blue focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="article-slug-url"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-700 font-mono focus:outline-none focus:ring-2 focus:ring-qc-blue focus:bg-white"
                />
              </div>
            </div>

            {/* Barangay & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Barangay Coverage <span className="text-red-500">*</span>
                </label>
                <select
                  value={barangay}
                  onChange={(e) => setBarangay(e.target.value as Barangay)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
                >
                  <option value="District-wide">District-wide (All D5)</option>
                  {D5_BARANGAYS.map((b) => (
                    <option key={b} value={b}>
                      Brgy. {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  News Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Author Name
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Maria Cruz"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Read Time
                </label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="e.g. 3 min read"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
                />
              </div>
            </div>

            {/* Summary / Deck */}
            <div className="space-y-1">
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                Summary / News Deck (1-2 sentences)
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief highlight that appears on the card and reader header..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue focus:bg-white"
              />
            </div>

            {/* Image URL & Presets */}
            <div className="space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-700 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-qc-blue" />
                  Featured Image URL
                </label>
                <span className="text-[10px] text-slate-500">Pick preset or paste custom photo link</span>
              </div>

              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
              />

              {/* Preset buttons */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] font-semibold text-slate-500 mr-1 self-center">Presets:</span>
                {PRESET_IMAGES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 hover:border-qc-blue text-slate-700 font-medium transition"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Caption */}
              <input
                type="text"
                value={imageCaption}
                onChange={(e) => setImageCaption(e.target.value)}
                placeholder="Photo caption (e.g. Inspection along Quirino Highway...)"
                className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-700 italic focus:outline-none focus:ring-1 focus:ring-qc-blue"
              />
            </div>

            {/* Full Article Content */}
            <div className="space-y-1">
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                Full Article Story (Markdown / Paragraphs) <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type the news story here. Separate paragraphs with a blank line for clean layout..."
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-serif text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-qc-blue focus:bg-white"
              />
              <p className="text-[10px] text-slate-400">
                Tip: Press Enter twice between paragraphs to automatically structure the reader view.
              </p>
            </div>

            {/* Tags */}
            <div className="space-y-1">
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
                placeholder="Novaliches, MRT-7, Traffic, Health"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-qc-blue"
              />
            </div>

            {/* Flags: Breaking, Featured, Status */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200">
              <label className="flex items-center gap-2 p-2.5 bg-red-50 border border-red-200 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                  className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-red-800 text-xs block">Breaking News</span>
                  <span className="text-[10px] text-red-600">Show in red ticker</span>
                </div>
              </label>

              <label className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-amber-900 text-xs block">Featured Hero</span>
                  <span className="text-[10px] text-amber-700">Display as main top headline</span>
                </div>
              </label>

              <div className="flex items-center gap-3 p-2.5 bg-slate-100 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-700 text-xs">Status:</span>
                <label className="flex items-center gap-1 text-xs cursor-pointer font-medium">
                  <input
                    type="radio"
                    name="status"
                    value="published"
                    checked={status === 'published'}
                    onChange={() => setStatus('published')}
                  />
                  <span>Published</span>
                </label>
                <label className="flex items-center gap-1 text-xs cursor-pointer font-medium text-slate-500">
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={status === 'draft'}
                    onChange={() => setStatus('draft')}
                  />
                  <span>Draft</span>
                </label>
              </div>
            </div>

            {/* Form Action Buttons */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-qc-blue text-white hover:bg-qc-blue-light font-bold transition shadow-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-qc-gold" />
                <span>{articleToEdit ? 'Save Changes' : 'Publish Article'}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Live Preview Mode */
          <div className="overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-2.5 rounded-lg text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>
                <strong>Article Preview:</strong> This is how the story will render for District 5 readers.
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-qc-gold text-slate-950 text-xs font-black px-2 py-0.5 rounded uppercase">
                  {category}
                </span>
                <span className="bg-qc-blue text-white text-xs font-semibold px-2 py-0.5 rounded">
                  Brgy. {barangay}
                </span>
                {isBreaking && (
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                    Breaking
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 leading-tight">
                {title || 'Untitled Article'}
              </h1>

              <p className="text-base text-slate-600 font-sans italic border-l-4 border-qc-gold pl-3">
                {summary || 'No summary entered yet.'}
              </p>

              <div className="text-xs text-slate-500 py-2 border-y border-slate-200 flex items-center justify-between">
                <span>By {author} &bull; {authorRole}</span>
                <span>{readTime}</span>
              </div>

              {imageUrl && (
                <div className="rounded-xl overflow-hidden max-h-80 bg-slate-100">
                  <img src={imageUrl} alt="preview" className="w-full h-full object-cover" />
                  {imageCaption && (
                    <p className="text-xs text-slate-500 italic text-center p-1">
                      {imageCaption}
                    </p>
                  )}
                </div>
              )}

              <div className="font-serif text-slate-800 space-y-4 text-base leading-relaxed pt-2">
                {content
                  ? content.split('\n\n').map((para, i) => <p key={i}>{para}</p>)
                  : <p className="text-slate-400 italic">No content written yet.</p>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className="px-4 py-2 bg-qc-blue text-white rounded-lg font-semibold text-xs"
              >
                Back to Editing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
