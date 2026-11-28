import React from 'react';
import { getPosts } from '@/lib/storage';
import HomePageClient from './HomePageClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const posts = await getPosts();
  return <HomePageClient initialPosts={posts} />;
}
