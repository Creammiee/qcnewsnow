import { createClient, SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;
let cachedAdminClient: SupabaseClient | null = null;

export function getSupabaseConfig() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    '';

  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    '';

  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    '';

  // Prefer server-only service role / secret key for Server Actions, falling back to anon / publishable key
  const key = serviceKey || anonKey;

  return {
    url: url.trim(),
    key: key.trim(),
    anonKey: anonKey.trim(),
    serviceKey: serviceKey.trim(),
    isConfigured: Boolean(url.trim() && key.trim()),
  };
}

export function getSupabaseClient(): SupabaseClient | null {
  const { url, key, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}

/**
 * Server-only Supabase Admin client using SUPABASE_SERVICE_ROLE_KEY / SUPABASE_SECRET_KEY.
 * Required for managing Supabase Auth accounts (auth.admin.*).
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) {
    return null;
  }

  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedAdminClient;
}

/**
 * Stateless per-request Supabase Auth client using the anon/publishable key.
 * Always creates a fresh instance so sign-in/session checks never share state across requests.
 */
export function getSupabaseAuthClient(): SupabaseClient | null {
  const { url, anonKey, key } = getSupabaseConfig();
  const authKey = anonKey || key;
  if (!url || !authKey) {
    return null;
  }

  return createClient(url, authKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
