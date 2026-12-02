'use server';

import { revalidatePath } from 'next/cache';
import { createPost, deletePost, updatePost } from '@/lib/storage';
import {
  checkAuth,
  clearAuthSession,
  createStaffAccount,
  deleteStaffAccount,
  getCurrentStaffUser,
  signInWithSupabase,
  StaffRole,
  updateStaffPassword,
} from '@/lib/auth';
import { formatMediaEmbed } from '@/lib/embedHelper';
import { Category, PostType } from '@/types/news';

export async function loginAction(formData: FormData) {
  const identifier = (formData.get('username') as string)?.trim();
  const password = (formData.get('password') as string)?.trim();

  if (!identifier || !password) {
    return { success: false, error: 'Please enter both email/username and password.' };
  }

  const result = await signInWithSupabase(identifier, password);
  if (result.success) {
    revalidatePath('/qc5-desk-hidden');
    return { success: true };
  }

  return { success: false, error: result.error || 'Invalid credentials.' };
}

export async function logoutAction() {
  await clearAuthSession();
  revalidatePath('/qc5-desk-hidden');
  return { success: true };
}

export async function createStaffAccountAction(formData: FormData) {
  const currentUser = await getCurrentStaffUser();
  if (!currentUser || currentUser.role !== 'admin') {
    return { success: false, error: 'Only administrators can create staff accounts.' };
  }

  const email = (formData.get('email') as string)?.trim();
  const username = (formData.get('username') as string)?.trim();
  const displayName = (formData.get('displayName') as string)?.trim();
  const password = (formData.get('password') as string)?.trim();
  const roleInput = (formData.get('role') as string)?.trim();
  const role: StaffRole = roleInput === 'admin' ? 'admin' : 'editor';

  if (!email) {
    return { success: false, error: 'Email or username is required.' };
  }

  if (!password || password.length < 8) {
    return { success: false, error: 'Password must be at least 8 characters.' };
  }

  const res = await createStaffAccount({
    email,
    password,
    username: username || undefined,
    displayName: displayName || undefined,
    role,
  });

  if (!res.success) {
    return { success: false, error: res.error || 'Failed to create account.' };
  }

  revalidatePath('/qc5-desk-hidden');
  return { success: true, user: res.user };
}

export async function deleteStaffAccountAction(userId: string) {
  const currentUser = await getCurrentStaffUser();
  if (!currentUser || currentUser.role !== 'admin') {
    return { success: false, error: 'Only administrators can delete staff accounts.' };
  }

  if (!userId) {
    return { success: false, error: 'User ID is required.' };
  }

  if (userId === currentUser.id) {
    return { success: false, error: 'You cannot delete your own active account.' };
  }

  const res = await deleteStaffAccount(userId);
  if (!res.success) {
    return { success: false, error: res.error || 'Failed to delete account.' };
  }

  revalidatePath('/qc5-desk-hidden');
  return { success: true };
}

export async function changePasswordAction(formData: FormData) {
  const currentUser = await getCurrentStaffUser();
  if (!currentUser) {
    return { success: false, error: 'Unauthorized. Please log in.' };
  }

  const newPassword = (formData.get('newPassword') as string)?.trim();
  const confirmPassword = (formData.get('confirmPassword') as string)?.trim();

  if (!newPassword || newPassword.length < 8) {
    return { success: false, error: 'New password must be at least 8 characters.' };
  }

  if (newPassword !== confirmPassword) {
    return { success: false, error: 'Passwords do not match.' };
  }

  const res = await updateStaffPassword(currentUser.id, newPassword);
  if (!res.success) {
    return { success: false, error: res.error || 'Failed to update password.' };
  }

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
  const customDate = (formData.get('customDate') as string)?.trim() || '';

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
    let createdAt: string | undefined = undefined;
    if (customDate) {
      const parsed = new Date(customDate);
      if (!isNaN(parsed.getTime())) {
        createdAt = parsed.toISOString();
      }
    }

    const created = await createPost({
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
      createdAt,
    });

    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    return { success: true, slug, post: created };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to save post.' };
  }
}

export async function updatePostAction(id: string, formData: FormData) {
  const isAuthed = await checkAuth();
  if (!isAuthed) {
    return { success: false, error: 'Unauthorized. Please log in.' };
  }

  if (!id) {
    return { success: false, error: 'Post ID is required.' };
  }

  const title = (formData.get('title') as string)?.trim();
  const type = (formData.get('type') as PostType) || 'article';
  const category = (formData.get('category') as Category) || 'District 5';
  const barangay = (formData.get('barangay') as string)?.trim() || '';
  const summary = (formData.get('summary') as string)?.trim() || '';
  const content = (formData.get('content') as string)?.trim() || '';
  const coverImage = (formData.get('coverImage') as string)?.trim() || '';
  const sourceUrl = (formData.get('sourceUrl') as string)?.trim() || '';
  const sourceName = (formData.get('sourceName') as string)?.trim() || '';
  const rawEmbed = (formData.get('embedHtml') as string)?.trim() || '';
  const embedHtml = formatMediaEmbed(rawEmbed);
  const customDate = (formData.get('customDate') as string)?.trim() || '';

  if (!title) {
    return { success: false, error: 'Article headline is required.' };
  }

  try {
    let createdAt: string | undefined = undefined;
    if (customDate) {
      const parsed = new Date(customDate);
      if (!isNaN(parsed.getTime())) {
        createdAt = parsed.toISOString();
      }
    }

    const updated = await updatePost(id, {
      type,
      title,
      category,
      barangay,
      summary,
      content,
      coverImage,
      sourceUrl,
      sourceName,
      embedHtml,
      ...(createdAt ? { createdAt } : {}),
    });

    if (!updated) {
      return { success: false, error: 'Post not found.' };
    }

    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    revalidatePath(`/post/${updated.slug}`);
    return { success: true, post: updated };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to update post.' };
  }
}

export async function updatePostDateAction(id: string, newDateString: string) {
  const isAuthed = await checkAuth();
  if (!isAuthed) {
    return { success: false, error: 'Unauthorized.' };
  }

  if (!id || !newDateString) {
    return { success: false, error: 'Post ID and date are required.' };
  }

  const parsed = new Date(newDateString);
  if (isNaN(parsed.getTime())) {
    return { success: false, error: 'Invalid date/time provided.' };
  }

  try {
    const updated = await updatePost(id, {
      createdAt: parsed.toISOString(),
    });

    if (!updated) {
      return { success: false, error: 'Post not found.' };
    }

    revalidatePath('/');
    revalidatePath('/qc5-desk-hidden');
    return { success: true, post: updated };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to update post date.' };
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
