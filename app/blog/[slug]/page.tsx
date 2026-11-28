import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import Footer from "../../components/Footer";
import ShareButtons from "./ShareButtons";
import { getArticle, getArticles } from "@/lib/venner";
import { query } from "@/lib/db";
import { blogPosts, BlogPost } from "../data";
import "../blog.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // 1. Check Venner SEO API first
  const vennerArticle = await getArticle(slug);
  if (vennerArticle) {
    const title = vennerArticle.seo?.title || vennerArticle.title;
    const description = vennerArticle.seo?.description || vennerArticle.excerpt;
    const url = vennerArticle.url || `https://www.wafflecastle.in/blog/${slug}`;
    return {
      title: `${title} | Waffle Castle`,
      description,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title,
        description,
        url,
        type: "article",
        publishedTime: vennerArticle.publishedAt,
        modifiedTime: vennerArticle.updatedAt,
        images: vennerArticle.featuredImage?.url
          ? [{ url: vennerArticle.featuredImage.url, alt: vennerArticle.featuredImage.alt || title }]
          : [],
      },
    };
  }

  // 2. Check PostgreSQL DB
  try {
    const res = await query(
      "SELECT title, excerpt, image_url, updated_at, created_at FROM public.blog_posts WHERE slug = $1 AND is_published = true LIMIT 1;",
      [slug]
    );
    if (res.rows.length > 0) {
      const p = res.rows[0];
      const url = `https://www.wafflecastle.in/blog/${slug}`;
      return {
        title: `${p.title} | Waffle Castle`,
        description: p.excerpt,
        alternates: {
          canonical: url,
        },
        openGraph: {
          title: p.title,
          description: p.excerpt,
          url,
          images: p.image_url ? [{ url: p.image_url }] : [],
        },
      };
    }
  } catch (err) {
    console.error("Error fetching metadata from DB:", err);
  }

  // 3. Check static data
  const staticPost = blogPosts.find((p) => p.slug === slug);
  if (staticPost) {
    return {
      title: `${staticPost.title} | Waffle Castle`,
      description: staticPost.excerpt,
      alternates: { canonical: `https://www.wafflecastle.in/blog/${slug}` },
    };
  }

  return {
    title: "Article Not Found | Waffle Castle",
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  // 1. Fetch from Venner SEO API
  const vennerArticle = await getArticle(slug);

  let post: BlogPost | null = null;
  let rawHtmlContent = "";

  if (vennerArticle) {
    rawHtmlContent = vennerArticle.contentHtml;
    const formattedDate = new Date(vennerArticle.publishedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    post = {
      slug: vennerArticle.slug,
      title: vennerArticle.title,
      category: vennerArticle.category || "Franchise",
      date: formattedDate,
      readTime: `${vennerArticle.readingTimeMinutes || 10} min read`,
      author: vennerArticle.author?.name || "Waffle Castle",
      authorRole: vennerArticle.author?.role || "Editorial Team",
      image: vennerArticle.featuredImage?.url || "/images/waffle-main.png",
      excerpt: vennerArticle.excerpt,
      content: vennerArticle.contentHtml,
    };
  } else {
    // 2. Fetch from local PostgreSQL database
    try {
      const res = await query(
        "SELECT * FROM public.blog_posts WHERE slug = $1 AND is_published = true LIMIT 1;",
        [slug]
      );
      if (res.rows.length > 0) {
        const item = res.rows[0];
        rawHtmlContent = item.content;
        post = {
          slug: item.slug,
          title: item.title,
          category: item.category,
          date: item.date,
          readTime: item.read_time,
          author: item.author,
          authorRole: item.author_role,
          image: item.image_url || "/images/waffle-main.png",
          excerpt: item.excerpt,
          content: item.content,
        };
      }
    } catch (err) {
      console.error("DB blog post lookup error:", err);
    }

    // 3. Static fallback
    if (!post) {
      const staticPost = blogPosts.find((p) => p.slug === slug);
      if (staticPost) {
        post = staticPost;
        rawHtmlContent = staticPost.content;
      }
    }
  }

  if (!post) {
    notFound();
  }

  // Fetch related articles
  let relatedPosts: BlogPost[] = [];
  try {
    const vennerList = await getArticles(1, 4);
    if (vennerList && vennerList.articles.length > 0) {
      relatedPosts = vennerList.articles
        .filter((a) => a.slug !== slug)
        .slice(0, 2)
        .map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category || "Franchise",
          date: new Date(a.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          readTime: `${a.readingTimeMinutes || 5} min read`,
          author: "Waffle Castle",
          authorRole: "Editorial Team",
          image: a.featuredImage?.url || "/images/waffle-main.png",
          excerpt: a.excerpt,
          content: "",
        }));
    }
  } catch (e) {
    console.error("Failed to fetch related Venner articles:", e);
  }

  if (relatedPosts.length < 2) {
    const staticRelated = blogPosts
      .filter((p) => p.slug !== slug)
      .slice(0, 2 - relatedPosts.length);
    relatedPosts = [...relatedPosts, ...staticRelated];
  }

  return (
    <main className="blog-detail-page">
      <div className="blog-container">
        {/* Back Link */}
        <Link href="/blog" className="blog-back-btn">
          <ArrowLeft size={16} /> Back to Chronicles
        </Link>

        <article className="article-wrapper">
          {/* Header */}
          <header className="article-header">
            <span className="section-pill">{post.category}</span>
            <h1>{post.title}</h1>

            <div className="article-header-meta">
              <div className="article-author-card">
                <div className="article-author-avatar">
                  {post.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="article-author-info">
                  <h4>{post.author}</h4>
                  <span>{post.authorRole}</span>
                </div>
              </div>

              <span className="article-meta-item">
                <Calendar size={16} /> {post.date}
              </span>

              <span className="article-meta-item">
                <Clock size={16} /> {post.readTime}
              </span>
            </div>
          </header>

          {/* Banner Image */}
          {post.image && (
            <div className="article-banner">
              <img src={post.image} alt={post.title} />
            </div>
          )}

          {/* Body Content */}
          <div className="article-body-wrapper">
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: rawHtmlContent }}
            />

            {/* Footer / Share actions */}
            <footer className="article-footer">
              <ShareButtons slug={post.slug} title={post.title} />
            </footer>
          </div>
        </article>

        {/* Read Next Section */}
        {relatedPosts.length > 0 && (
          <section className="related-section">
            <h2>Read Next</h2>
            <div className="blog-grid">
              {relatedPosts.map((rPost) => (
                <article key={rPost.slug} className="blog-card">
                  <div className="card-image-wrap">
                    <img src={rPost.image} alt={rPost.title} />
                    <span className="card-tag">{rPost.category}</span>
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={13} /> {rPost.date}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} /> {rPost.readTime}
                      </span>
                    </div>
                    <h3>{rPost.title}</h3>
                    <p>{rPost.excerpt}</p>
                    <div className="card-footer">
                      <div className="card-author">
                        <div className="card-author-avatar">
                          {rPost.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span className="card-author-name">{rPost.author}</span>
                      </div>
                      <Link href={`/blog/${rPost.slug}`} className="card-link">
                        Read <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </main>
  );
}
