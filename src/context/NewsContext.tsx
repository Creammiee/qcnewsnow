'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Article, Barangay, Category, AdminStats } from '@/types/news';
import { INITIAL_ARTICLES } from '@/data/seedArticles';

interface NewsContextType {
  articles: Article[];
  filteredArticles: Article[];
  selectedBarangay: Barangay;
  setSelectedBarangay: (barangay: Barangay) => void;
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeArticle: Article | null;
  setActiveArticle: (article: Article | null) => void;
  breakingArticles: Article[];
  featuredArticle: Article | null;
  subFeaturedArticles: Article[];
  // Admin actions
  addArticle: (newArticle: Omit<Article, 'id' | 'views'>) => void;
  updateArticle: (id: string, updated: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
  toggleArticleStatus: (id: string) => void;
  toggleBreaking: (id: string) => void;
  toggleFeatured: (id: string) => void;
  resetToDefaultArticles: () => void;
  incrementViews: (id: string) => void;
  adminStats: AdminStats;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (logged: boolean) => void;
}

const STORAGE_KEY = 'qc_district5_news_articles_v1';
const ADMIN_SESSION_KEY = 'qc_district5_admin_auth_v1';

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedBarangay, setSelectedBarangay] = useState<Barangay>('All Barangays');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Initialize from LocalStorage or seed data
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setArticles(parsed);
        } else {
          setArticles(INITIAL_ARTICLES);
        }
      } else {
        setArticles(INITIAL_ARTICLES);
      }

      const adminAuth = localStorage.getItem(ADMIN_SESSION_KEY);
      if (adminAuth === 'true') {
        setIsAdminLoggedIn(true);
      }
    } catch {
      setArticles(INITIAL_ARTICLES);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to LocalStorage whenever articles change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
      } catch (err) {
        console.error('Failed to persist articles in localStorage', err);
      }
    }
  }, [articles, isLoaded]);

  // Persist admin auth
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(ADMIN_SESSION_KEY, isAdminLoggedIn ? 'true' : 'false');
    }
  }, [isAdminLoggedIn, isLoaded]);

  // Helper for admin actions
  const addArticle = (data: Omit<Article, 'id' | 'views'>) => {
    const newArticle: Article = {
      ...data,
      id: `d5-${Date.now()}`,
      views: 1,
    };

    // If marked as featured, make sure other articles are updated if needed
    setArticles((prev) => {
      let updated = [...prev];
      if (newArticle.isFeatured) {
        updated = updated.map((art) => ({ ...art, isFeatured: false }));
      }
      return [newArticle, ...updated];
    });
  };

  const updateArticle = (id: string, updated: Partial<Article>) => {
    setArticles((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, ...updated };
        }
        // If this article becomes featured, remove featured from others
        if (updated.isFeatured && item.id !== id) {
          return { ...item, isFeatured: false };
        }
        return item;
      })
    );
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
    if (activeArticle?.id === id) {
      setActiveArticle(null);
    }
  };

  const toggleArticleStatus = (id: string) => {
    setArticles((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'published' ? 'draft' : 'published' }
          : item
      )
    );
  };

  const toggleBreaking = (id: string) => {
    setArticles((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isBreaking: !item.isBreaking } : item))
    );
  };

  const toggleFeatured = (id: string) => {
    setArticles((prev) =>
      prev.map((item) => ({
        ...item,
        isFeatured: item.id === id ? !item.isFeatured : false,
      }))
    );
  };

  const resetToDefaultArticles = () => {
    setArticles(INITIAL_ARTICLES);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ARTICLES));
    } catch (e) {
      console.error(e);
    }
  };

  const incrementViews = (id: string) => {
    setArticles((prev) =>
      prev.map((item) => (item.id === id ? { ...item, views: item.views + 1 } : item))
    );
  };

  // Filtered articles for public view (only published)
  const publishedArticles = articles.filter((a) => a.status === 'published');

  const filteredArticles = publishedArticles.filter((article) => {
    const matchBarangay =
      selectedBarangay === 'All Barangays' ||
      article.barangay === selectedBarangay ||
      article.barangay === 'District-wide';

    const matchCategory =
      selectedCategory === 'All' || article.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchSearch =
      query === '' ||
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query) ||
      article.tags.some((t) => t.toLowerCase().includes(query)) ||
      article.barangay.toLowerCase().includes(query);

    return matchBarangay && matchCategory && matchSearch;
  });

  const breakingArticles = publishedArticles.filter((a) => a.isBreaking);

  const featuredArticle =
    publishedArticles.find((a) => a.isFeatured) || publishedArticles[0] || null;

  const subFeaturedArticles = publishedArticles
    .filter((a) => a.id !== featuredArticle?.id)
    .slice(0, 2);

  const adminStats: AdminStats = {
    totalArticles: articles.length,
    publishedCount: publishedArticles.length,
    draftCount: articles.filter((a) => a.status === 'draft').length,
    totalViews: articles.reduce((sum, a) => sum + (a.views || 0), 0),
    breakingCount: articles.filter((a) => a.isBreaking).length,
  };

  return (
    <NewsContext.Provider
      value={{
        articles,
        filteredArticles,
        selectedBarangay,
        setSelectedBarangay,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        activeArticle,
        setActiveArticle,
        breakingArticles,
        featuredArticle,
        subFeaturedArticles,
        addArticle,
        updateArticle,
        deleteArticle,
        toggleArticleStatus,
        toggleBreaking,
        toggleFeatured,
        resetToDefaultArticles,
        incrementViews,
        adminStats,
        isAdminLoggedIn,
        setIsAdminLoggedIn,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
}
