import fs from 'fs/promises';
import path from 'path';
import { Post } from '@/types/news';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'posts.json');

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DATA_FILE, '[]', 'utf-8');
  }
}

export async function getPosts(): Promise<Post[]> {
  await ensureFile();
  try {
    const content = await fs.readFile(DATA_FILE, 'utf-8');
    const posts: Post[] = JSON.parse(content || '[]');
    return posts.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (err) {
    console.error('Error reading posts from local storage:', err);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export async function createPost(
  postData: Omit<Post, 'id' | 'createdAt'> & { createdAt?: string }
): Promise<Post> {
  await ensureFile();
  const posts = await getPosts();

  const newPost: Post = {
    ...postData,
    id: `post-${Date.now()}`,
    createdAt: postData.createdAt ? new Date(postData.createdAt).toISOString() : new Date().toISOString(),
  };

  posts.unshift(newPost);
  posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  await fs.writeFile(DATA_FILE, JSON.stringify(posts, null, 2), 'utf-8');
  return newPost;
}

export async function updatePost(
  id: string,
  updates: Partial<Post>
): Promise<Post | null> {
  await ensureFile();
  const posts = await getPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return null;

  posts[index] = {
    ...posts[index],
    ...updates,
  };

  posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  await fs.writeFile(DATA_FILE, JSON.stringify(posts, null, 2), 'utf-8');
  return posts[index];
}

export async function deletePost(id: string): Promise<boolean> {
  await ensureFile();
  const posts = await getPosts();
  const filtered = posts.filter((p) => p.id !== id);
  await fs.writeFile(DATA_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
  return true;
}
