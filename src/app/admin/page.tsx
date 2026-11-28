import React from 'react';
import { redirect } from 'next/navigation';
import { checkAuth } from '@/lib/auth';
import { getPosts } from '@/lib/storage';
import AdminDashboardClient from './AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const isAuthed = await checkAuth();

  if (!isAuthed) {
    redirect('/admin/login');
  }

  const posts = await getPosts();

  return <AdminDashboardClient initialPosts={posts} />;
}
