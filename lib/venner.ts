const base = process.env.VENNER_API_URL || "https://seo.vennerwp.com/api/public/v1";

const getHeaders = () => ({
  Authorization: `Bearer ${process.env.VENNER_API_KEY || "vsk__U-ofFBpWNvlNonzxonZNv5OZ5RbuklJ"}`,
  "Content-Type": "application/json",
});

export interface VennerArticleListItem {
  id: string;
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  featuredImage: { url: string; alt?: string } | null;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
}

export interface VennerArticlesResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  articles: VennerArticleListItem[];
}

export interface VennerArticleDetail {
  id: string;
  slug: string;
  url: string;
  status: string;
  title: string;
  excerpt: string;
  seo?: {
    title?: string;
    description?: string;
    focusKeyword?: string;
  };
  category: string;
  tags: string[];
  featuredImage: { url: string; alt?: string } | null;
  author: { name?: string; role?: string } | null;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  faq?: Array<{ question: string; answer: string }>;
  contentHtml: string;
}

export async function getArticles(page = 1, limit = 20): Promise<VennerArticlesResponse | null> {
  try {
    const res = await fetch(`${base}/articles?page=${page}&limit=${limit}`, {
      headers: getHeaders(),
      next: { revalidate: 300, tags: ["venner"] },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Venner getArticles error:", err);
    return null;
  }
}

export async function getArticle(slug: string): Promise<VennerArticleDetail | null> {
  try {
    const res = await fetch(`${base}/articles/${slug}`, {
      headers: getHeaders(),
      next: { revalidate: 300, tags: ["venner"] },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error(`Venner getArticle(${slug}) error:`, err);
    return null;
  }
}
