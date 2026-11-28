'use server';

import { revalidatePath } from 'next/cache';
import { createPost, deletePost } from '@/lib/storage';
import { checkAuth, setAuthSession, clearAuthSession, verifyCredentials } from '@/lib/auth';
import { formatMediaEmbed } from '@/lib/embedHelper';
import { Category, PostType } from '@/types/news';

export async function loginAction(formData: FormData) {
  const username = (formData.get('username') as string)?.trim();
  const password = (formData.get('password') as string)?.trim();

  if (!username || !password) {
    return { success: false, error: 'Please enter both username and password.' };
  }

  if (verifyCredentials(username, password)) {
    await setAuthSession();
    return { success: true };
  }

  return { success: false, error: 'Invalid username or password.' };
}

export async function logoutAction() {
  await clearAuthSession();
  revalidatePath('/qc5-desk-hidden');
  return { success: true };
}

export async function createPostAction(formData: FormData) {
  const isAuthed = await checkAuth();
  if (!isAuthed) {
    return { success: false, error: 'Unauthorized. Please log in.' };
  }

  const title = (formData.get('title') as string)?.trim();
  const type = (formData.get('type') as PostType) || 'article';
  const category = (formData.get('category') as Category) || 'District 5';
  const barangay = (formData.get('barangay') as string)?.trim() || 'Novaliches';
  const summary = (formData.get('summary') as string)?.trim() || '';
  const content = (formData.get('content') as string)?.trim() || '';
  const coverImage = (formData.get('coverImage') as string)?.trim() || '';
  const sourceUrl = (formData.get('sourceUrl') as string)?.trim() || '';
  const sourceName = (formData.get('sourceName') as string)?.trim() || '';
  const rawEmbed = (formData.get('embedHtml') as string)?.trim() || '';
  const embedHtml = formatMediaEmbed(rawEmbed);

  if (!title) {
    return { success: false, error: 'Article headline is required.' };
  }

  // Generate URL-friendly slug
  const baseSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

  try {
    await createPost({
      slug,
      type,
      title,
      summary: summary || undefined,
      content: content || undefined,
      category,
      barangay: barangay || undefined,
      coverImage: coverImage || undefined,
      sourceUrl: sourceUrl || undefined,
      sourceName: sourceName || undefined,
      embedHtml: embedHtml || undefined,
    });

    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    return { success: true, slug };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to save post.' };
  }
}

export async function deletePostAction(id: string) {
  const isAuthed = await checkAuth();
  if (!isAuthed) {
    return { success: false, error: 'Unauthorized.' };
  }

  try {
    await deletePost(id);
    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to delete post.' };
  }
}
