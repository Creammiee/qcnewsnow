export type PostType = 'article' | 'link' | 'embed' | 'quick';

export type Category = 'All' | 'District 5' | 'Traffic' | 'City Hall' | 'Community';

export const CATEGORIES: Category[] = [
  'All',
  'District 5',
  'Traffic',
  'City Hall',
  'Community',
];

export interface Post {
  id: string;
  slug: string;
  type: PostType;
  title: string;
  summary?: string;
  content?: string;
  category: Category;
  barangay?: string; // e.g. Fairview, Novaliches Proper, Lagro, Commonwealth
  coverImage?: string;
  sourceUrl?: string; // For link posts
  sourceName?: string; // e.g. "QC Government", "MMDA", "Rappler"
  embedHtml?: string; // Raw iframe or social embed url
  createdAt: string;
}
