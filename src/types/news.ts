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
  barangay?: string;
  coverImage?: string;
  sourceUrl?: string;
  sourceName?: string;
  embedHtml?: string;
  createdAt: string;
}
