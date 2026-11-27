"use client";

import {
  ArrowRight,
  Sparkles,
  Compass,
  Trophy,
  Gift,
  Crown,
  Star,
  Zap,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import "./journey.css";

const achievementImages = [
  {
    id: 1,
    image: "/images/waffle-castle-india-stores-banner.jpg",
    alt: "120+ Stores Milestone - Growing Moments Across India",
  },
  {
    id: 2,
    image: "/images/hour-special-waffle.jpg",
    alt: "Castle Hour Specials Recognition",
  },
  {
    id: 3,
    image: "/images/1782898517257-1n1a3492-jpg.jpg",
    alt: "Royal Store Launch & Excellence",
  },
  {
    id: 4,
    image: "/images/1779777720040-dsc05963.jpg",
    alt: "Culinary & Creator Event Recognition",
  },
  {
    id: 5,
    image: "/images/1779777881984-dsc05668.jpg",
    alt: "Royal Hospitality Accolade",
  },
  {
    id: 6,
    image: "/images/1779773589354-dsc05033.jpg",
    alt: "1 Million Smiles Milestone",
  },
];

export default function OurJourneyPage() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === "Escape") setActiveImageIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : achievementImages.length - 1
        );
      }
      if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) =>
          prev !== null && prev < achievementImages.length - 1 ? prev + 1 : 0
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex]);
  return (
    <main className="journey-page">
      <section className="journey-hero">
        <motion.div
          className="journey-hero-copy section-title"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="section-pill">The Royal Heritage</span>
          <h1>The Royal Story Of <span>Waffle Castle</span></h1>
          <p>
            The story of Waffle Castle began with a single spark of passion. In December 2023,
            Jignesh Jadhav and Upendra Chauhan embarked on a quest to transform a humble
            roadside cart into a kingdom of sweetness. Every recipe we create is a
            chapter of our royal heritage.
          </p>
          <div className="hero-actions">
            <a href="#story" className="cta-btn">
              Our Royal Story <ArrowRight size={18} />
            </a>
            <div className="hero-stats">
              <div className="stat-item">
                <strong>120+</strong>
                <span>Stores</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>Premium</strong>
                <span>Quality</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="journey-hero-visual-premium"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="hero-main-wrapper">
            <img src="/images/waffle-castle-royal-waffle-post.png" alt="Waffle Castle signature royal waffle poster" className="hero-img-main floating" />
            <div className="hero-floating-card top-right glass">
              <Crown size={24} />
              <span>Signature Craft</span>
            </div>
            <div className="hero-floating-card bottom-left glass">
              <Star size={24} />
              <span>Royal Taste</span>
            </div>
          </div>
          <div className="hero-glow-sphere" />
        </motion.div>
      </section>

      <section className="journey-milestones">
        <div className="milestone-header">
          <span className="section-pill">Our Milestones</span>
          <h2>Every Waffle, Every Moment, <span>A Royal Milestone.</span></h2>
        </div>

        <div className="milestone-timeline">
          <motion.div
            className="milestone-card milestone-card-left milestone-card-1"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="milestone-crown">
              <Crown size={32} />
            </div>
            <div className="milestone-content">
              <span className="milestone-year">Dec 2023</span>
              <h3>The Royal Dream Begins</h3>
              <p>Two friends, one passion, infinite possibilities. The first cart launches with bold flavors and bigger dreams.</p>
            </div>
          </motion.div>

          <div className="milestone-center-line" />

          <motion.div
            className="milestone-card milestone-card-right milestone-card-2"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="milestone-crown">
              <Star size={32} />
            </div>
            <div className="milestone-content">
              <span className="milestone-year">Jan 2024</span>
              <h3>The Flavor Revolution</h3>
              <p>Lines wrapped around the block. Customers crave the unique, crispy, and indulgent waffle experience.</p>
            </div>
          </motion.div>

          <motion.div
            className="milestone-card milestone-card-left milestone-card-3"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="milestone-crown">
              <Zap size={32} />
            </div>
            <div className="milestone-content">
              <span className="milestone-year">Apr 2024</span>
              <h3>First Castle Opens</h3>
              <p>The first outlet launches with royal ambiance, premium ingredients, and a full menu of signature creations.</p>
            </div>
          </motion.div>

          <motion.div
            className="milestone-card milestone-card-right milestone-card-4"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="milestone-crown">
              <Trophy size={32} />
            </div>
            <div className="milestone-content">
              <span className="milestone-year">Dec 2024</span>
              <h3>Kingdom Expansion</h3>
              <p>Multiple locations across cities. Waffle Castle becomes synonymous with premium waffles and exceptional service.</p>
            </div>
          </motion.div>

          <motion.div
            className="milestone-card milestone-card-left milestone-card-5"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="milestone-crown">
              <Sparkles size={32} />
            </div>
            <div className="milestone-content">
              <span className="milestone-year">2025+</span>
              <h3>The Royal Legacy</h3>
              <p>Franchise partnerships, new innovations, and a growing community of waffle lovers across the nation.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="journey-story" id="story">
        <motion.div
          className="story-copy"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-pill">The Royal Story</span>
          <h2>Taste The <span>Royal Waffle</span></h2>
          <p>
            The Royal Story of Waffle Castle is more than a business timeline; it is a
            journey of relentless pursuit. From the first roadside cart to our signature
            castle locations, we have never compromised on the 'Royal Standard'. Every
            waffle is a canvas of flavour, crafted with premium ingredients and served
            with the warmth of true hospitality.
          </p>

          <ul className="story-list">
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Compass size={24} />
              <div>
                <strong>Defined By Purpose</strong>
                <p>Starting with a vision to redefine the waffle experience in every city.</p>
              </div>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Trophy size={24} />
              <div>
                <strong>Craftsmanship</strong>
                <p>Every waffle is a craftsmanship of flavors, loaded with premium ingredients and served with the warmth of true happiness.</p>
              </div>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Gift size={24} />
              <div>
                <strong>Shared Joy</strong>
                <p>Creating memorable moments and sweet smiles with every guest we serve.</p>
              </div>
            </motion.li>
          </ul>
        </motion.div>

        <motion.div
          className="story-visual-creative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="story-img-main-wrap">
            <img src="/images/waffle-main.png" alt="Handcrafted Belgian waffle with melted chocolate at Waffle Castle" className="story-img-main" />
          </div>
          <div className="story-brand-values">
            <div className="value-item"><Crown size={20} /> <span>Royal</span></div>
            <div className="value-item"><Star size={20} /> <span>Premium</span></div>
            <div className="value-item"><Zap size={20} /> <span>Flavour</span></div>
          </div>
        </motion.div>
      </section>

      {/* Achievements or Rewards Section */}
      <section className="journey-achievements" id="achievements">
        <motion.div
          className="achievements-section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-pill">Honors & Accolades</span>
          <h2>Achievements or <span>Rewards</span></h2>
          <p>
            From industry recognition to culinary milestones, celebrate the royal moments,
            honors, and customer love that define our journey of excellence.
          </p>
        </motion.div>

        {/* Pure Image Grid */}
        <div className="journey-achievements-image-grid">
          {achievementImages.map((item, index) => (
            <motion.div
              key={item.id}
              className="journey-achievement-img-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              onClick={() => setActiveImageIndex(index)}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="journey-achievement-img"
                loading="lazy"
              />
              <div className="journey-achievement-img-overlay">
                <div className="journey-zoom-btn" title="View Full Image">
                  <Maximize2 size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeImageIndex !== null && achievementImages[activeImageIndex] && (
            <motion.div
              className="achievements-lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImageIndex(null)}
            >
              <motion.div
                className="achievements-lightbox-wrap"
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="achievements-lightbox-close"
                  onClick={() => setActiveImageIndex(null)}
                  aria-label="Close"
                >
                  <X size={22} />
                </button>

                <img
                  src={achievementImages[activeImageIndex].image}
                  alt={achievementImages[activeImageIndex].alt}
                  className="achievements-lightbox-img"
                />

                <button
                  type="button"
                  className="achievements-lightbox-nav prev"
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev !== null && prev > 0
                        ? prev - 1
                        : achievementImages.length - 1
                    )
                  }
                  aria-label="Previous image"
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  type="button"
                  className="achievements-lightbox-nav next"
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev !== null && prev < achievementImages.length - 1
                        ? prev + 1
                        : 0
                    )
                  }
                  aria-label="Next image"
                >
                  <ChevronRight size={24} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="product-highlights">
        <motion.div
          className="highlights-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="highlights-header section-title">
            <span className="section-pill">Product Highlights</span>
            <h2>Crafted For The <span>Royal Taste</span></h2>
          </div>

          <div className="highlights-grid">
            <motion.div
              className="highlight-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="highlight-icon">
                <Sparkles size={32} />
              </div>
              <h3>Freshly Crafted</h3>
              <p>Every waffle is made fresh to order for the perfect bite.</p>
            </motion.div>

            <motion.div
              className="highlight-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="highlight-icon">
                <Crown size={32} />
              </div>
              <h3>Premium Ingredients</h3>
              <p>Rich chocolate, quality toppings, and unforgettable flavors.</p>
            </motion.div>

            <motion.div
              className="highlight-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="highlight-icon">
                <Gift size={32} />
              </div>
              <h3>Made for Moments</h3>
              <p>From celebrations to cravings, there’s a sweet treat for every occasion.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="journey-cta">
        <motion.div
          className="cta-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-content">
            <span className="section-pill">Join The Legacy</span>
            <h2>Ready To Taste The <span>Next Chapter?</span></h2>
            <p>
              Whether you are curious about our story or eager to experience our signature
              waffles, we are always ready to welcome you to the castle.
            </p>
            <div className="cta-actions">
              <a href="/contact-us" className="cta-btn">
                Contact Us
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
