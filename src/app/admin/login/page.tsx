'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/app/actions';
import { Lock, ArrowLeft, AlertCircle, Shield, KeyRound, Check } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('qcnews2026');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    try {
      const res = await loginAction(formData);
      if (res.success) {
        router.push('/admin');
        router.refresh();
      } else {
        setError(res.error || 'Invalid credentials');
      }
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Background radial ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8 space-y-6 relative z-10 backdrop-blur-md">
        {/* Branding & Masthead */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-block group">
            <img
              src="/logo-white.png"
              alt="QC News Now"
              className="h-10 w-auto mx-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
              <Shield className="w-3 h-3 text-cyan-400" />
              Editorial Control Center
            </div>
            <h1 className="text-2xl font-serif font-black text-white tracking-tight">
              Newsroom Staff Access
            </h1>
            <p className="text-xs text-slate-400">
              Sign in to publish, edit, and manage Quezon City & District 5 news.
            </p>
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3 bg-red-950/80 border border-red-800 text-red-200 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          <div className="space-y-1.5">
            <label className="block font-bold text-slate-300 uppercase tracking-wider text-[11px]">
              Editor Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              className="w-full p-3 bg-slate-800/90 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-bold text-slate-300 uppercase tracking-wider text-[11px]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full p-3 bg-slate-800/90 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl transition text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98 cursor-pointer"
          >
            <Lock className="w-4 h-4 text-slate-950" />
            <span>{loading ? 'Verifying Credentials...' : 'Sign In to Newsroom Desk'}</span>
          </button>
        </form>

        {/* Local Credentials Quick Helper */}
        <div className="p-3.5 bg-slate-800/60 border border-slate-700/60 rounded-xl text-xs text-slate-300 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200 text-[11px] flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-cyan-400" /> Default Local Credentials:
            </span>
            <button
              type="button"
              onClick={() => {
                setUsername('admin');
                setPassword('qcnews2026');
              }}
              className="text-[10px] text-cyan-400 hover:underline font-bold"
            >
              Autofill
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="bg-slate-900/80 p-2 rounded border border-slate-700">
              <span className="text-slate-400 block text-[9px] uppercase">User:</span>
              <strong className="text-white">admin</strong>
            </div>
            <div className="bg-slate-900/80 p-2 rounded border border-slate-700">
              <span className="text-slate-400 block text-[9px] uppercase">Pass:</span>
              <strong className="text-white">qcnews2026</strong>
            </div>
          </div>
        </div>

        <div className="text-center pt-1 border-t border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 font-semibold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public News Feed
          </Link>
        </div>
      </div>
    </div>
  );
}
