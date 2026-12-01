import fs from 'fs/promises';
import path from 'path';
import { Category, Post, PostType } from '@/types/news';
import { getSupabaseClient } from '@/lib/supabase';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'posts.json');

interface PostRow {
  id: string;
  slug: string;
  type: string;
  title: string;
  summary: string | null;
  content: string | null;
  category: string;
  barangay: string | null;
  cover_image: string | null;
  source_url: string | null;
  source_name: string | null;
  embed_html: string | null;
  created_at: string;
}

function rowToPost(row: PostRow): Post {
  return {
    id: row.id,
    slug: row.slug,
    type: (row.type as PostType) || 'article',
    title: row.title,
    summary: row.summary ?? undefined,
    content: row.content ?? undefined,
    category: (row.category as Category) || 'District 5',
    barangay: row.barangay ?? undefined,
    coverImage: row.cover_image ?? undefined,
    sourceUrl: row.source_url ?? undefined,
    sourceName: row.source_name ?? undefined,
    embedHtml: row.embed_html ?? undefined,
    createdAt: row.created_at,
  };
}

function postToRow(post: Post): PostRow {
  return {
    id: post.id,
    slug: post.slug,
    type: post.type,
    title: post.title,
    summary: post.summary ?? null,
    content: post.content ?? null,
    category: post.category,
    barangay: post.barangay ?? null,
    cover_image: post.coverImage ?? null,
    source_url: post.sourceUrl ?? null,
    source_name: post.sourceName ?? null,
    embed_html: post.embedHtml ?? null,
    created_at: post.createdAt,
  };
}

async function readLocalPosts(): Promise<Post[]> {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf-8');
    const posts: Post[] = JSON.parse(content || '[]');
    return posts.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

async function writeLocalPosts(posts: Post[]): Promise<void> {
  try {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(posts, null, 2), 'utf-8');
  } catch (err: any) {
    if (err?.code === 'EROFS' || process.env.VERCEL) {
      throw new Error(
        'Cannot write to local filesystem on Vercel. Please configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY) in your Vercel Environment Variables.'
      );
    }
    throw err;
  }
}

export async function getPosts(): Promise<Post[]> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return (data as PostRow[]).map(rowToPost);
    }

    console.error('Supabase getPosts error (falling back to local seed):', error?.message);
  }

  return readLocalPosts();
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (!error && data) {
      return rowToPost(data as PostRow);
    }

    if (error) {
      console.error('Supabase getPostBySlug error (falling back to local seed):', error.message);
    }
  }

  const posts = await readLocalPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export async function createPost(
  postData: Omit<Post, 'id' | 'createdAt'> & { createdAt?: string }
): Promise<Post> {
  const newPost: Post = {
    ...postData,
    id: `post-${Date.now()}`,
    createdAt: postData.createdAt
      ? new Date(postData.createdAt).toISOString()
      : new Date().toISOString(),
  };

  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .insert(postToRow(newPost))
      .select('*')
      .single();

    if (error) {
      throw new Error(`Supabase error creating post: ${error.message}`);
    }

    return rowToPost(data as PostRow);
  }

  const posts = await readLocalPosts();
  posts.unshift(newPost);
  posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  await writeLocalPosts(posts);
  return newPost;
}

export async function updatePost(
  id: string,
  updates: Partial<Post>
): Promise<Post | null> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const rowUpdates: Record<string, unknown> = {};
    if (updates.slug !== undefined) rowUpdates.slug = updates.slug;
    if (updates.type !== undefined) rowUpdates.type = updates.type;
    if (updates.title !== undefined) rowUpdates.title = updates.title;
    if (updates.summary !== undefined) rowUpdates.summary = updates.summary ?? null;
    if (updates.content !== undefined) rowUpdates.content = updates.content ?? null;
    if (updates.category !== undefined) rowUpdates.category = updates.category;
    if (updates.barangay !== undefined) rowUpdates.barangay = updates.barangay ?? null;
    if (updates.coverImage !== undefined) rowUpdates.cover_image = updates.coverImage ?? null;
    if (updates.sourceUrl !== undefined) rowUpdates.source_url = updates.sourceUrl ?? null;
    if (updates.sourceName !== undefined) rowUpdates.source_name = updates.sourceName ?? null;
    if (updates.embedHtml !== undefined) rowUpdates.embed_html = updates.embedHtml ?? null;
    if (updates.createdAt !== undefined) rowUpdates.created_at = updates.createdAt;

    const { data, error } = await supabase
      .from('posts')
      .update(rowUpdates)
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase error updating post: ${error.message}`);
    }

    return data ? rowToPost(data as PostRow) : null;
  }

  const posts = await readLocalPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return null;

  posts[index] = {
    ...posts[index],
    ...updates,
  };

  posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  await writeLocalPosts(posts);
  return posts[index];
}

export async function deletePost(id: string): Promise<boolean> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) {
      throw new Error(`Supabase error deleting post: ${error.message}`);
    }
    return true;
  }

  const posts = await readLocalPosts();
  const filtered = posts.filter((p) => p.id !== id);
  await writeLocalPosts(filtered);
  return true;
}
