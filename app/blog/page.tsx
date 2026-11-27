import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import Footer from "../components/Footer";
import { getArticles } from "@/lib/venner";
import { query } from "@/lib/db";
import { blogPosts, BlogPost } from "./data";
import "./blog.css";

export const metadata: Metadata = {
  title: "Waffle Wisdom & Sweet Stories | Waffle Castle Blog",
  description:
    "Welcome to the official Waffle Castle blog. Step inside our world of culinary craftsmanship, sweet history, event diaries, and secret dessert pairings.",
};

export const revalidate = 300;

export default async function BlogPage() {
  const allPosts: BlogPost[] = [];
  const seenSlugs = new Set<string>();

  // 1. Fetch Venner SEO articles
  try {
    const vennerData = await getArticles(1, 20);
    if (vennerData && Array.isArray(vennerData.articles)) {
      for (const item of vennerData.articles) {
        if (!seenSlugs.has(item.slug)) {
          seenSlugs.add(item.slug);
          const formattedDate = new Date(item.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
          allPosts.push({
            slug: item.slug,
            title: item.title,
            category: item.category || "Franchise",
            date: formattedDate,
            readTime: `${item.readingTimeMinutes || 10} min read`,
            author: "Waffle Castle",
            authorRole: "Editorial Team",
            image: item.featuredImage?.url || "/images/waffle-main.png",
            excerpt: item.excerpt,
            content: "",
          });
        }
      }
    }
  } catch (err) {
    console.error("Error fetching Venner articles for blog page:", err);
  }

  // 2. Fetch PostgreSQL database posts
  try {
    const res = await query(
      "SELECT slug, title, category, date, read_time, author, author_role, image_url, excerpt FROM public.blog_posts WHERE is_published = true ORDER BY created_at DESC;"
    );
    for (const item of res.rows) {
      if (!seenSlugs.has(item.slug)) {
        seenSlugs.add(item.slug);
        allPosts.push({
          slug: item.slug,
          title: item.title,
          category: item.category,
          date: item.date,
          readTime: item.read_time,
          author: item.author,
          authorRole: item.author_role,
          image: item.image_url || "/images/waffle-main.png",
          excerpt: item.excerpt,
          content: "",
        });
      }
    }
  } catch (err) {
    console.error("Error fetching DB posts for blog page:", err);
  }

  // 3. Static fallback if needed
  if (allPosts.length === 0) {
    for (const item of blogPosts) {
      if (!seenSlugs.has(item.slug)) {
        seenSlugs.add(item.slug);
        allPosts.push(item);
      }
    }
  }

  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;
  const displayPosts = featuredPost ? allPosts.slice(1) : allPosts;

  return (
    <main className="blog-page">
      <div className="blog-container">
        {/* Hero Banner Section */}
        <section className="blog-hero">
          <span className="section-pill">Our Blog</span>
          <h1>
            Waffle Wisdom & <span>Sweet Stories</span>
          </h1>
          <p>
            Welcome to the official Waffle Castle blog. Step inside our world of culinary craftsmanship,
            sweet history, event diaries, and secret dessert pairings.
          </p>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="featured-section">
            <Link href={`/blog/${featuredPost.slug}`} style={{ textDecoration: "none" }}>
              <div className="featured-blog-card">
                <div className="featured-image-wrap">
                  <img src={featuredPost.image} alt={featuredPost.title} />
                </div>
                <div className="featured-content">
                  <span className="badge-featured">Featured Post</span>
                  <div className="featured-meta">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={13} /> {featuredPost.date}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} /> {featuredPost.readTime}
                    </span>
                  </div>
                  <h2>{featuredPost.title}</h2>
                  <p>{featuredPost.excerpt}</p>
                  <div className="author-meta">
                    <div className="author-avatar">
                      {featuredPost.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="author-details">
                      <h4>{featuredPost.author}</h4>
                      <span>{featuredPost.authorRole}</span>
                    </div>
                  </div>
                  <span className="read-more-btn">
                    Read Article <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Main Grid Section */}
        {displayPosts.length > 0 && (
          <section className="grid-section">
            <div className="blog-grid">
              {displayPosts.map((post) => (
                <article key={post.slug} className="blog-card">
                  <div className="card-image-wrap">
                    <img src={post.image} alt={post.title} />
                    <span className="card-tag">{post.category}</span>
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={13} /> {post.date}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} /> {post.readTime}
                      </span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>

                    <div className="card-footer">
                      <div className="card-author">
                        <div className="card-author-avatar">
                          {post.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span className="card-author-name">{post.author}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className="card-link">
                        Read <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {allPosts.length === 0 && (
          <div className="no-results">
            <BookOpen size={48} className="mx-auto mb-4 opacity-50" style={{ display: "block" }} />
            <h3>No Articles Found</h3>
            <p>We couldn't find any articles. Check back soon for sweet stories!</p>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
