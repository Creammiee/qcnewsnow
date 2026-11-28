export type Barangay =
  | 'All Barangays'
  | 'District-wide'
  | 'Bagbag'
  | 'Capri'
  | 'Fairview'
  | 'Greater Lagro'
  | 'Gulod'
  | 'Kaligayahan'
  | 'Nagkaisang Nayon'
  | 'North Fairview'
  | 'Novaliches Proper'
  | 'Pasong Putik Proper'
  | 'San Agustin'
  | 'San Bartolome'
  | 'Santa Lucia'
  | 'Santa Monica';

export const D5_BARANGAYS: Barangay[] = [
  'Bagbag',
  'Capri',
  'Fairview',
  'Greater Lagro',
  'Gulod',
  'Kaligayahan',
  'Nagkaisang Nayon',
  'North Fairview',
  'Novaliches Proper',
  'Pasong Putik Proper',
  'San Agustin',
  'San Bartolome',
  'Santa Lucia',
  'Santa Monica',
];

export type Category =
  | 'All'
  | 'Governance & City Hall'
  | 'Traffic & Infrastructure'
  | 'Community & Barangay'
  | 'Health & Safety'
  | 'Public Works & Flood'
  | 'Education & Youth'
  | 'Business & Economy';

export const CATEGORIES: Category[] = [
  'Governance & City Hall',
  'Traffic & Infrastructure',
  'Community & Barangay',
  'Health & Safety',
  'Public Works & Flood',
  'Education & Youth',
  'Business & Economy',
];

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: Category;
  barangay: Barangay;
  author: string;
  authorRole: string;
  publishedAt: string;
  imageUrl: string;
  imageCaption?: string;
  isBreaking?: boolean;
  isFeatured?: boolean;
  status: 'published' | 'draft';
  views: number;
  readTime: string;
  tags: string[];
}

export interface AdminStats {
  totalArticles: number;
  publishedCount: number;
  draftCount: number;
  totalViews: number;
  breakingCount: number;
}
