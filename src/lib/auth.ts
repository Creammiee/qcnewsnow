import { cookies } from 'next/headers';
import type { User } from '@supabase/supabase-js';
import { getSupabaseAdminClient, getSupabaseAuthClient } from '@/lib/supabase';

const ACCESS_COOKIE = 'qc_sb_access_token';
const REFRESH_COOKIE = 'qc_sb_refresh_token';
const LEGACY_SESSION_COOKIE = 'qc_admin_session';

export type StaffRole = 'admin' | 'editor';

export interface StaffUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  role: StaffRole;
  createdAt: string;
  lastSignInAt?: string | null;
}

const DEFAULT_STAFF_DOMAIN = 'qcnewsnow.ph';

function normalizeStaffRole(user: User): StaffRole | null {
  const role = user.app_metadata?.role;
  if (role === 'admin' || role === 'editor') {
    return role;
  }
  return null;
}

function toStaffUser(user: User): StaffUser | null {
  const role = normalizeStaffRole(user);
  if (!role || !user.email) return null;

  const fallbackUsername = user.email.split('@')[0] || 'staff';
  const username =
    typeof user.user_metadata?.username === 'string' && user.user_metadata.username.trim()
      ? user.user_metadata.username.trim()
      : fallbackUsername;
  const displayName =
    typeof user.user_metadata?.display_name === 'string' && user.user_metadata.display_name.trim()
      ? user.user_metadata.display_name.trim()
      : username;

  return {
    id: user.id,
    email: user.email,
    username,
    displayName,
    role,
    createdAt: user.created_at,
    lastSignInAt: user.last_sign_in_at ?? null,
  };
}

function setSessionCookies(accessToken: string, refreshToken: string) {
  const cookieStore = cookies();
  const baseOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
  };

  cookieStore.set(ACCESS_COOKIE, accessToken, {
    ...baseOptions,
    maxAge: 60 * 60 * 24 * 7, // 7 days (validated by Supabase JWT expiry + refresh)
  });

  cookieStore.set(REFRESH_COOKIE, refreshToken, {
    ...baseOptions,
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export async function clearAuthSession(): Promise<void> {
  const cookieStore = cookies();
  cookieStore.delete(ACCESS_COOKIE);
  cookieStore.delete(REFRESH_COOKIE);
  cookieStore.delete(LEGACY_SESSION_COOKIE);
}

/**
 * Resolves a username (e.g. "admin") or email to a Supabase Auth email address.
 */
async function resolveLoginEmail(identifier: string): Promise<string> {
  const cleaned = identifier.trim().toLowerCase();
  if (cleaned.includes('@')) {
    return cleaned;
  }

  const adminClient = getSupabaseAdminClient();
  if (adminClient) {
    const { data } = await adminClient.auth.admin.listUsers({ page: 1, perPage: 200 });
    const match = data?.users?.find((u) => {
      const metaUsername =
        typeof u.user_metadata?.username === 'string'
          ? u.user_metadata.username.trim().toLowerCase()
          : '';
      const emailPrefix = u.email?.split('@')[0]?.toLowerCase() || '';
      return metaUsername === cleaned || emailPrefix === cleaned;
    });
    if (match?.email) {
      return match.email;
    }
  }

  return `${cleaned}@${DEFAULT_STAFF_DOMAIN}`;
}

export async function signInWithSupabase(
  identifier: string,
  password: string
): Promise<{ success: boolean; user?: StaffUser; error?: string }> {
  const authClient = getSupabaseAuthClient();
  if (!authClient) {
    return {
      success: false,
      error: 'Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.',
    };
  }

  const email = await resolveLoginEmail(identifier);
  const { data, error } = await authClient.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user || !data.session) {
    return {
      success: false,
      error: 'Invalid email/username or password.',
    };
  }

  const staffUser = toStaffUser(data.user);
  if (!staffUser) {
    return {
      success: false,
      error: 'This Supabase account does not have newsroom staff permissions.',
    };
  }

  setSessionCookies(data.session.access_token, data.session.refresh_token);
  return { success: true, user: staffUser };
}

export async function getCurrentStaffUser(): Promise<StaffUser | null> {
  const authClient = getSupabaseAuthClient();
  if (!authClient) {
    return null;
  }

  const cookieStore = cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE)?.value;

  if (!accessToken && !refreshToken) {
    return null;
  }

  if (accessToken) {
    const { data, error } = await authClient.auth.getUser(accessToken);
    if (!error && data.user) {
      return toStaffUser(data.user);
    }
  }

  if (refreshToken) {
    const { data, error } = await authClient.auth.refreshSession({
      refresh_token: refreshToken,
    });
    if (!error && data.user && data.session) {
      try {
        setSessionCookies(data.session.access_token, data.session.refresh_token);
      } catch {
        // Server Components cannot mutate cookies; Server Actions will refresh them on next write.
      }
      return toStaffUser(data.user);
    }
  }

  return null;
}

export async function checkAuth(): Promise<boolean> {
  const user = await getCurrentStaffUser();
  return Boolean(user);
}

export async function listStaffAccounts(): Promise<StaffUser[]> {
  const adminClient = getSupabaseAdminClient();
  if (!adminClient) {
    return [];
  }

  const { data, error } = await adminClient.auth.admin.listUsers({
    page: 1,
    perPage: 200,
  });

  if (error || !data?.users) {
    console.error('Failed to list Supabase Auth users:', error?.message);
    return [];
  }

  return data.users
    .map(toStaffUser)
    .filter((u): u is StaffUser => u !== null)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export async function createStaffAccount(params: {
  email: string;
  password: string;
  username?: string;
  displayName?: string;
  role: StaffRole;
}): Promise<{ success: boolean; user?: StaffUser; error?: string }> {
  const adminClient = getSupabaseAdminClient();
  if (!adminClient) {
    return {
      success: false,
      error: 'SUPABASE_SERVICE_ROLE_KEY is required to manage staff accounts.',
    };
  }

  const rawEmail = params.email.trim().toLowerCase();
  const email = rawEmail.includes('@') ? rawEmail : `${rawEmail}@${DEFAULT_STAFF_DOMAIN}`;
  const username = (params.username?.trim() || email.split('@')[0]).toLowerCase();
  const displayName = params.displayName?.trim() || username;

  const { data, error } = await adminClient.auth.admin.createUser({
    email,
    password: params.password,
    email_confirm: true,
    app_metadata: {
      role: params.role,
    },
    user_metadata: {
      username,
      display_name: displayName,
    },
  });

  if (error || !data.user) {
    return {
      success: false,
      error: error?.message || 'Failed to create Supabase account.',
    };
  }

  const staffUser = toStaffUser(data.user);
  if (!staffUser) {
    return { success: false, error: 'Account created but missing staff role metadata.' };
  }

  return { success: true, user: staffUser };
}

export async function deleteStaffAccount(
  userId: string
): Promise<{ success: boolean; error?: string }> {
  const adminClient = getSupabaseAdminClient();
  if (!adminClient) {
    return {
      success: false,
      error: 'SUPABASE_SERVICE_ROLE_KEY is required to delete staff accounts.',
    };
  }

  const { error } = await adminClient.auth.admin.deleteUser(userId);
  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function updateStaffPassword(
  userId: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const adminClient = getSupabaseAdminClient();
  if (!adminClient) {
    return {
      success: false,
      error: 'SUPABASE_SERVICE_ROLE_KEY is required to update passwords.',
    };
  }

  const { error } = await adminClient.auth.admin.updateUserById(userId, {
    password: newPassword,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}
