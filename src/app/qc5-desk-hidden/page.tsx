import React from 'react';
import { getCurrentStaffUser, listStaffAccounts } from '@/lib/auth';
import { getPosts } from '@/lib/storage';
import HiddenLoginForm from './HiddenLoginForm';
import HiddenDashboardClient from './HiddenDashboardClient';

export const dynamic = 'force-dynamic';

export default async function HiddenAdminPage() {
  const currentUser = await getCurrentStaffUser();

  if (!currentUser) {
    return <HiddenLoginForm />;
  }

  const [posts, staffAccounts] = await Promise.all([
    getPosts(),
    currentUser.role === 'admin' ? listStaffAccounts() : Promise.resolve([currentUser]),
  ]);

  return (
    <HiddenDashboardClient
      initialPosts={posts}
      currentUser={currentUser}
      initialStaffAccounts={staffAccounts}
    />
  );
}
