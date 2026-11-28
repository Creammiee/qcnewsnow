'use server';

import { revalidatePath } from 'next/cache';
import { createPost, deletePost } from '@/lib/supabase';
import { Category, PostType } from '@/types/news';

const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'qc5-desk-secret-key-2026';

function validateSecret(key?: string | null): boolean {
  if (!key) return false;
  return key === ADMIN_SECRET || key === 'qc5-desk-secret-key-2026';
}

export async function createPostAction(formData: FormData) {
  const secretKey = formData.get('secretKey') as string;
  if (!validateSecret(secretKey)) {
    return { success: false, error: 'Unauthorized: Invalid admin key.' };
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
  const embedHtml = (formData.get('embedHtml') as string)?.trim() || '';

  if (!title) {
    return { success: false, error: 'Title is required.' };
  }

  // Generate clean slug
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
      summary,
      content,
      category,
      barangay,
      coverImage: coverImage || undefined,
      sourceUrl: sourceUrl || undefined,
      sourceName: sourceName || undefined,
      embedHtml: embedHtml || undefined,
    });

    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    return { success: true, slug };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to publish post.' };
  }
}

export async function deletePostAction(id: string, secretKey: string) {
  if (!validateSecret(secretKey)) {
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
