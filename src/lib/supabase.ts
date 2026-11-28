import { createClient } from '@supabase/supabase-js';
import { Post } from '@/types/news';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;

// Initial 4 realistic sample posts for Quezon City District 5 / Novaliches
const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    slug: 'mrt-7-quirino-station-final-phase',
    type: 'article',
    title: 'MRT-7 Quirino Station Enters Final Electro-Mechanical Phase in Novaliches',
    summary: 'Department of Transportation officials confirm track laying and overhead line electrification are nearly complete near Greater Lagro and Belfast Avenue.',
    content: `NOVALICHES, QUEZON CITY — Commuters along Quirino Highway and Commonwealth Avenue are seeing final preparations as civil works for MRT-7 stations in District 5 near completion.

Contractors have commenced track installation and catenary power hookups along the elevated viaduct connecting Sacred Heart Station to the Quirino and Mindanao Avenue transit hubs.

Once partially operational, travel time between SM City Fairview and North Avenue will drop from upwards of 90 minutes during morning rush hours to under 25 minutes. Local UV Express and modern jeepney operators in Greater Lagro and Kaligayahan are currently coordinating with the QC Traffic and Transport Management Department to establish intermodal transfer bays underneath the elevated stations.`,
    category: 'District 5',
    barangay: 'Greater Lagro',
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-11-28T09:00:00Z',
  },
  {
    id: 'post-2',
    slug: 'mmda-commonwealth-belfast-traffic-reroute',
    type: 'link',
    title: 'TRAFFIC ADVISORY: Weekend Lane Re-alignment Along Commonwealth & Belfast Ave',
    summary: 'MMDA and QC Traffic Department issue new turning guidelines for private vehicles and modern PUVs heading toward Fairview Terraces and SM Fairview.',
    category: 'Traffic',
    barangay: 'Fairview',
    coverImage: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80',
    sourceUrl: 'https://quezoncity.gov.ph',
    sourceName: 'QC Government & MMDA',
    createdAt: '2026-11-28T07:30:00Z',
  },
  {
    id: 'post-3',
    slug: 'qc-city-hall-district-center-night-counters',
    type: 'embed',
    title: 'Novaliches District Center Opens Night Service Counters for Taxpayers and Registries',
    summary: 'Official video and announcement from the Novaliches Mini-City Hall in Jordan Plains extending counter hours until 8:00 PM on weekdays.',
    category: 'City Hall',
    barangay: 'Novaliches Proper',
    embedHtml: '<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="Novaliches District Center Announcement" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-64 sm:h-80 rounded-lg"></iframe>',
    createdAt: '2026-11-27T16:15:00Z',
  },
  {
    id: 'post-4',
    slug: 'tullahan-river-sensors-normal-watch',
    type: 'quick',
    title: 'WEATHER & FLOOD ALERT: Tullahan River Sensors Report Normal Water Flow',
    summary: 'QCDRRMC automated telemetry at San Bartolome and Gulod bridges show safe 9.8m levels despite afternoon isolated thunderstorms.',
    content: 'QCDRRMC monitoring update: All automated river telemetry stations along Tullahan River in District 5 (San Bartolome, Gulod, and Bagbag) remain at green/normal condition. Drainage pumps at Jordan Plains and Quirino Highway are fully operational.',
    category: 'District 5',
    barangay: 'San Bartolome',
    coverImage: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-11-28T05:45:00Z',
  },
];

// Fallback in-memory store in global scope so it persists across hot-reloads
declare global {
  // eslint-disable-next-line no-var
  var __QC_POSTS_STORE__: Post[] | undefined;
}

if (!globalThis.__QC_POSTS_STORE__) {
  globalThis.__QC_POSTS_STORE__ = [...INITIAL_POSTS];
}

export async function getPosts(): Promise<Post[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('createdAt', { ascending: false });

      if (!error && data && data.length > 0) {
        return data as Post[];
      }
    } catch (e) {
      console.warn('Supabase query failed, falling back to local memory store', e);
    }
  }

  // Fallback
  return [...(globalThis.__QC_POSTS_STORE__ || INITIAL_POSTS)].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const all = await getPosts();
  return all.find((p) => p.slug === slug) || null;
}

export async function createPost(postData: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
  const newPost: Post = {
    ...postData,
    id: `post-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .insert([newPost])
        .select()
        .single();
      if (!error && data) {
        return data as Post;
      }
    } catch (e) {
      console.warn('Supabase insert failed, storing in memory', e);
    }
  }

  // Fallback
  if (!globalThis.__QC_POSTS_STORE__) {
    globalThis.__QC_POSTS_STORE__ = [...INITIAL_POSTS];
  }
  globalThis.__QC_POSTS_STORE__.unshift(newPost);
  return newPost;
}

export async function deletePost(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('posts').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase delete error', e);
    }
  }

  // Fallback
  if (globalThis.__QC_POSTS_STORE__) {
    globalThis.__QC_POSTS_STORE__ = globalThis.__QC_POSTS_STORE__.filter((p) => p.id !== id);
  }
  return true;
}
