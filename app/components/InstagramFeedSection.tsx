"use client";

import { useEffect, useState, useRef } from "react";
import { FaInstagram } from "react-icons/fa6";
import { ArrowUpRight, Play, Film, ChevronLeft, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/db/client";

interface InstagramPost {
  id: string;
  title?: string;
  caption: string;
  media_type?: string;
  media_url: string;
  post_url: string;
  display_order?: number;
  is_active?: boolean;
}

export default function InstagramFeedSection() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    let mounted = true;
    const fetchInstagramPosts = async () => {
      try {
        const client = createClient();
        const { data, error } = await client
          .from("instagram_posts")
          .select("*")
          .eq("is_active", true)
          .order("display_order", { ascending: true })
          .limit(20);

        if (!error && data && mounted) {
          setPosts(data);
        }
      } catch (e) {
        console.error("Failed to fetch instagram reels:", e);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchInstagramPosts();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(checkScroll, 150);
    const handleResize = () => checkScroll();
    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [posts]);

  const slide = (direction: "prev" | "next") => {
    if (!sliderRef.current) return;
    const clientWidth = sliderRef.current.clientWidth;
    // Slide by ~1 view (or ~3/4 of container width)
    const scrollAmount = direction === "next" ? clientWidth * 0.75 : -clientWidth * 0.75;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 400);
  };

  return (
    <section className="instagram-feed-section" id="instagram-feed">
      <div className="instagram-container">
        {/* Section Header */}
        <div className="instagram-header">
          <div className="instagram-header-left">
            <h2 className="instagram-title">
              Feed Your<span>Feed</span>
            </h2>
          </div>

          <div className="instagram-header-right">
            <a
              href="https://www.instagram.com/waffle_castle_official/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-follow-btn"
            >
              <div className="instagram-btn-icon-wrap">
                <FaInstagram size={18} />
              </div>
              <span>Follow @waffle_castle_official</span>
              <ArrowUpRight size={18} className="instagram-arrow-icon" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="instagram-empty-state">
            <p style={{ color: "#d8b493", fontSize: 16 }}>Loading reels…</p>
          </div>
        ) : posts.length === 0 ? (
          /* Empty State when user hasn't added reels yet */
          <div className="instagram-empty-state">
            <div className="empty-reel-icon">
              <Film size={36} color="#f6a52a" />
            </div>
            <h3 className="empty-reel-title">Watch Our Reels On Instagram</h3>
            <p className="empty-reel-desc">
              Follow <strong>@waffle_castle_official</strong> for mouth-watering
              crispy waffles, thick shakes, BTS clips, and sweet deals!
            </p>
            <a
              href="https://www.instagram.com/waffle_castle_official/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-follow-btn"
              style={{ marginTop: 16 }}
            >
              <FaInstagram size={18} />
              <span>Watch Reels On Instagram</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        ) : (
          /* 4-Grid Carousel with Slide Navigation */
          <div className="instagram-slider-wrapper">
            {posts.length > 4 && (
              <button
                type="button"
                onClick={() => slide("prev")}
                className={`instagram-nav-btn prev ${!canScrollLeft ? "disabled" : ""}`}
                aria-label="Previous Reels"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <div
              className="instagram-slider-track"
              ref={sliderRef}
              onScroll={checkScroll}
            >
              {posts.map((post) => (
                <a
                  key={post.id}
                  href={
                    post.post_url ||
                    "https://www.instagram.com/waffle_castle_official/reels/"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="instagram-card"
                >
                  <div className="instagram-card-media">
                    <video
                      src={post.media_url}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      ref={(el) => {
                        if (el) {
                          el.defaultMuted = true;
                          el.muted = true;
                          el.volume = 0;
                        }
                      }}
                    />
                    <div className="reel-play-indicator">
                      <Play size={16} fill="#ffffff" color="#ffffff" />
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="instagram-card-overlay">
                    <div className="instagram-card-badge">
                      <FaInstagram size={22} />
                    </div>

                    {post.title && (
                      <h4 className="instagram-card-title">{post.title}</h4>
                    )}

                    <span className="instagram-view-btn">
                      Watch on Instagram <ArrowUpRight size={14} />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {posts.length > 4 && (
              <button
                type="button"
                onClick={() => slide("next")}
                className={`instagram-nav-btn next ${!canScrollRight ? "disabled" : ""}`}
                aria-label="Next Reels"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
