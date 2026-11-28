'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useNews } from '@/context/NewsContext';
import { Article, Barangay, Category, D5_BARANGAYS, CATEGORIES } from '@/types/news';
import AdminArticleFormModal from '@/components/AdminArticleFormModal';
import {
  PenTool,
  PlusCircle,
  Trash2,
  Edit,
  Eye,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Star,
  Search,
  Filter,
  ArrowLeft,
  Lock,
  Unlock,
  ShieldCheck,
  FileText,
  BarChart3,
  Calendar,
} from 'lucide-react';

export default function AdminPage() {
  const {
    articles,
    deleteArticle,
    toggleArticleStatus,
    toggleBreaking,
    toggleFeatured,
    resetToDefaultArticles,
    adminStats,
    isAdminLoggedIn,
    setIsAdminLoggedIn,
    setActiveArticle,
  } = useNews();

  // Authentication pin state
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [articleToEdit, setArticleToEdit] = useState<Article | null>(null);

  // Filters inside admin table
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [barangayFilter, setBarangayFilter] = useState<string>('all');
  const [searchTable, setSearchTable] = useState('');

  // Demo PIN is 1122 (QC Helpline 122) or any non-empty click
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1122' || pinInput.toLowerCase() === 'admin' || pinInput === '122') {
      setIsAdminLoggedIn(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleCreateNew = () => {
    setArticleToEdit(null);
    setIsModalOpen(true);
  };

  const handleEdit = (art: Article) => {
    setArticleToEdit(art);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete this article?\n\n"${title}"`)) {
      deleteArticle(id);
    }
  };

  const handleResetData = () => {
    if (
      window.confirm(
        'Restore initial District 5 seed articles? This will reload the 12 authentic demo articles for Novaliches & Fairview.'
      )
    ) {
      resetToDefaultArticles();
    }
  };

  // Filtered table rows
  const displayedArticles = articles.filter((art) => {
    const matchStatus =
      statusFilter === 'all' || art.status === statusFilter;
    const matchBarangay =
      barangayFilter === 'all' || art.barangay === barangayFilter;
    const matchSearch =
      searchTable.trim() === '' ||
      art.title.toLowerCase().includes(searchTable.toLowerCase()) ||
      art.author.toLowerCase().includes(searchTable.toLowerCase()) ||
      art.barangay.toLowerCase().includes(searchTable.toLowerCase());
    return matchStatus && matchBarangay && matchSearch;
  });

  // If not logged in, show clean access gate
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-qc-blue text-qc-gold flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <span className="text-[10px] font-bold text-qc-gold uppercase tracking-wider block bg-slate-900 py-1 px-3 rounded-full w-max mx-auto mb-2">
              Quezon City District 5
            </span>
            <h1 className="text-2xl font-serif font-black text-slate-900">
              Newsroom Admin Portal
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Authorized access for editorial staff, bureau correspondents, and District 5 public information officers.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div className="text-left space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Editorial Access PIN
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Enter PIN (Demo: 1122 or 122)"
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-center font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-qc-blue"
                autoFocus
              />
              {pinError && (
                <p className="text-xs text-red-600 font-medium">
                  Invalid PIN. Enter 1122 or 122 for editor demo access.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-qc-blue text-white rounded-lg text-xs font-bold hover:bg-qc-blue-light transition shadow-md flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4 text-qc-gold" />
              <span>Unlock Admin Desk</span>
            </button>
          </form>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-[11px] text-slate-500 space-y-1">
            <p className="font-semibold text-slate-700">Editor Demo Credentials:</p>
            <p>PIN: <code className="bg-slate-200 px-1 py-0.5 rounded font-mono font-bold text-slate-800">1122</code> or click instant login</p>
            <button
              type="button"
              onClick={() => {
                setPinInput('1122');
                setIsAdminLoggedIn(true);
              }}
              className="text-qc-blue font-bold underline hover:text-qc-blue-light text-xs pt-1 block mx-auto"
            >
              Instant 1-Click Demo Login
            </button>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to News Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/60 pb-16">
      {/* Admin Top Banner */}
      <div className="bg-slate-900 text-white border-b border-slate-800 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-qc-blue flex items-center justify-center text-qc-gold font-bold">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-qc-gold text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  CMS Desk
                </span>
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Logged In as Editor-in-Chief
                </span>
              </div>
              <h1 className="text-xl font-serif font-black tracking-tight text-white">
                QC District 5 News Admin & Article Publisher
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCreateNew}
              className="px-4 py-2 bg-qc-gold text-slate-950 font-bold rounded-lg text-xs hover:bg-qc-gold-light transition shadow-sm flex items-center gap-1.5 active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post New Article</span>
            </button>

            <Link
              href="/"
              className="px-3.5 py-2 bg-slate-800 text-slate-200 hover:text-white rounded-lg text-xs font-semibold hover:bg-slate-700 transition flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>View Live Site</span>
            </Link>

            <button
              onClick={() => setIsAdminLoggedIn(false)}
              className="px-3 py-2 bg-red-950 text-red-300 hover:text-white rounded-lg text-xs font-semibold hover:bg-red-900 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-qc-blue flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Articles</p>
              <p className="text-xl font-black text-slate-900">{adminStats.totalArticles}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Published</p>
              <p className="text-xl font-black text-slate-900">{adminStats.publishedCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Drafts</p>
              <p className="text-xl font-black text-slate-900">{adminStats.draftCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Breaking Alerts</p>
              <p className="text-xl font-black text-slate-900">{adminStats.breakingCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3 col-span-2 sm:col-span-1">
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Readers</p>
              <p className="text-xl font-black text-slate-900">{adminStats.totalViews.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Management Table Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table Header Controls */}
          <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif font-black text-lg text-slate-900">
                District 5 Article Registry
              </h2>
              <p className="text-xs text-slate-500">
                Manage, edit, publish, or feature news stories across the 14 barangays.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTable}
                  onChange={(e) => setSearchTable(e.target.value)}
                  placeholder="Filter table..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-qc-blue w-40 sm:w-48"
                />
              </div>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="text-xs py-1.5 px-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-qc-blue"
              >
                <option value="all">All Statuses</option>
                <option value="published">Published Only</option>
                <option value="draft">Drafts Only</option>
              </select>

              {/* Barangay */}
              <select
                value={barangayFilter}
                onChange={(e) => setBarangayFilter(e.target.value)}
                className="text-xs py-1.5 px-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-qc-blue max-w-[150px]"
              >
                <option value="all">All Barangays</option>
                <option value="District-wide">District-wide</option>
                {D5_BARANGAYS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              {/* Reset to Seed Demo Data */}
              <button
                onClick={handleResetData}
                title="Restore default QC D5 articles"
                className="px-2.5 py-1.5 text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo</span>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Article</th>
                  <th className="py-3 px-4">Barangay & Category</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Views</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Badges</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedArticles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                      No articles match the current filter.
                    </td>
                  </tr>
                ) : (
                  displayedArticles.map((art) => (
                    <tr key={art.id} className="hover:bg-slate-50/80 transition">
                      {/* Title & Preview Image */}
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={art.imageUrl}
                            alt=""
                            className="w-12 h-10 object-cover rounded flex-shrink-0 bg-slate-200"
                          />
                          <div className="overflow-hidden">
                            <p
                              onClick={() => setActiveArticle(art)}
                              className="font-serif font-bold text-slate-900 truncate hover:text-qc-blue cursor-pointer"
                              title={art.title}
                            >
                              {art.title}
                            </p>
                            <p className="text-[10px] text-slate-400 font-mono">
                              {new Date(art.publishedAt).toLocaleDateString('en-PH')}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Barangay & Category */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-qc-blue block">
                          {art.barangay}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {art.category}
                        </span>
                      </td>

                      {/* Author */}
                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        {art.author}
                      </td>

                      {/* Views */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-600">
                        {art.views.toLocaleString()}
                      </td>

                      {/* Status Toggle */}
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => toggleArticleStatus(art.id)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition flex items-center gap-1 ${
                            art.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              art.status === 'published' ? 'bg-emerald-600' : 'bg-slate-500'
                            }`}
                          />
                          {art.status === 'published' ? 'Published' : 'Draft'}
                        </button>
                      </td>

                      {/* Badges / Toggles */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          {/* Breaking Toggle */}
                          <button
                            onClick={() => toggleBreaking(art.id)}
                            title="Toggle Breaking News Alert"
                            className={`p-1 rounded text-[10px] font-bold transition ${
                              art.isBreaking
                                ? 'bg-red-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-400 hover:text-red-600 hover:bg-red-50'
                            }`}
                          >
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </button>

                          {/* Featured Hero Toggle */}
                          <button
                            onClick={() => toggleFeatured(art.id)}
                            title="Toggle Top Hero Featured"
                            className={`p-1 rounded text-[10px] font-bold transition ${
                              art.isFeatured
                                ? 'bg-amber-400 text-slate-950 shadow-xs'
                                : 'bg-slate-100 text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Preview in Reader */}
                          <button
                            onClick={() => setActiveArticle(art)}
                            title="Preview Article"
                            className="p-1.5 text-slate-600 hover:text-qc-blue hover:bg-slate-100 rounded transition"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => handleEdit(art)}
                            title="Edit Article"
                            className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(art.id, art.title)}
                            title="Delete Article"
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Article Creation / Editing Modal */}
      <AdminArticleFormModal
        isOpen={isModalOpen}
        articleToEdit={articleToEdit}
        onClose={() => {
          setIsModalOpen(false);
          setArticleToEdit(null);
        }}
      />
    </div>
  );
}
