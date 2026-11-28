import React from 'react';
import { checkAuth } from '@/lib/auth';
import { getPosts } from '@/lib/storage';
import HiddenLoginForm from './HiddenLoginForm';
import HiddenDashboardClient from './HiddenDashboardClient';

export const dynamic = 'force-dynamic';

export default async function HiddenAdminPage() {
  const isAuthed = await checkAuth();

  if (!isAuthed) {
    return <HiddenLoginForm />;
  }

  const posts = await getPosts();
  return <HiddenDashboardClient initialPosts={posts} />;
}
