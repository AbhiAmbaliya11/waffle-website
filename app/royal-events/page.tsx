"use client";

import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import "./events.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Heart,
  Music,
  Moon,
  Star,
  CalendarDays,
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import { createClient } from "@/lib/db/client";

interface PastEvent {
  id?: string;
  title: string;
  spotlight_text: string;
  description: string;
  image_url: string;
  tags: string[];
}

interface RoyalMemory {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
  date: string;
  caption: string;
}

const royalMemories: RoyalMemory[] = [
  {
    id: "mem-1",
    title: "120+ Stores Milestone Celebration",
    category: "Store Openings",
    image: "/images/waffle-castle-india-stores-banner.jpg",
    location: "Pan India",
    date: "16 Months Journey",
    caption:
      "Crowning 17 states across India with royal waffle happiness, 120+ stores, and unforgettable sweet memories.",
  },
  {
    id: "mem-2",
    title: "Midnight Dessert Crawl",
    category: "Squad Vibes",
    image: "/images/1779777881984-dsc05668.jpg",
    location: "Castle Central",
    date: "Night Owls",
    caption:
      "When midnight strikes, waffle cravings take over. Good music, thick coolers, and late-night squad laughs.",
  },
  {
    id: "mem-3",
    title: "Royal Birthday Celebrations",
    category: "Celebrations",
    image: "/images/birthday-waffle.png",
    location: "VIP Castle Lounge",
    date: "Birthday Special",
    caption:
      "Making birthdays sweeter with towering waffle cakes, golden crowns, and celebration sparklers.",
  },
  {
    id: "mem-4",
    title: "Creator Meet & Taste Testing",
    category: "Foodie Love",
    image: "/images/1779777720040-dsc05963.jpg",
    location: "Grand Tasting Hall",
    date: "Creator Collab",
    caption:
      "Behind the scenes with top food creators diving into warm Belgian chocolate overloads and signature shakes.",
  },
  {
    id: "mem-5",
    title: "Castle Hour Special Treats",
    category: "Foodie Love",
    image: "/images/hour-special-waffle.jpg",
    location: "All Outlets",
    date: "1 PM - 5 PM Treat",
    caption:
      "Daily happy hour goodness — crispy waffles, chilled shakes, and exclusive afternoon delights.",
  },
  {
    id: "mem-6",
    title: "Family Sunday Fam-Jam",
    category: "Celebrations",
    image: "/images/1779773589354-dsc05033.jpg",
    location: "Castle Express",
    date: "Sunday Treat",
    caption:
      "Sweet moments shared across generations: fluffy mini pancakes, crispy waffles, and endless smiles.",
  },
  {
    id: "mem-7",
    title: "New Castle Inauguration",
    category: "Store Openings",
    image: "/images/1782898517257-1n1a3492-jpg.jpg",
    location: "New Store Launch",
    date: "Grand Opening",
    caption:
      "The ribbon was cut and the doors opened to hundreds of waffle lovers stepping into our newest kingdom.",
  },
  {
    id: "mem-8",
    title: "Belgian Chocolate Long Sticks",
    category: "Squad Vibes",
    image: "/images/1779859888744-belgian-chocolate-long-waffle-stick.jpg",
    location: "Walk-in Street Corner",
    date: "Street Treat",
    caption:
      "On-the-go crunch loaded with rich chocolate and sprinkles — perfection in every bite.",
  },
];

const categories = ["All", "Celebrations", "Store Openings", "Squad Vibes", "Foodie Love"];

export default function RoyalEventsPage() {
  const [eventsList, setEventsList] = useState<PastEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeMemoryIndex, setActiveMemoryIndex] = useState<number | null>(null);

  const filteredMemories =
    activeFilter === "All"
      ? royalMemories
      : royalMemories.filter((m) => m.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeMemoryIndex === null) return;
      if (e.key === "Escape") setActiveMemoryIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveMemoryIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : filteredMemories.length - 1
        );
      }
      if (e.key === "ArrowRight") {
        setActiveMemoryIndex((prev) =>
          prev !== null && prev < filteredMemories.length - 1 ? prev + 1 : 0
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMemoryIndex, filteredMemories.length]);

  useEffect(() => {
    async function fetchDatabaseEvents() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("past_events")
          .select("*")
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching past events from database:", error);
          return;
        }

        if (data) {
          setEventsList(data);
        }
      } catch (err) {
        console.error("Failed to load past events from database:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDatabaseEvents();
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Table Reservation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "events", ...formData }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setSubmitted(true);
      setFormData({ name: "", phone: "", email: "", eventType: "Table Reservation", message: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const moments = [
    {
      title: "Instagrammable Setups",
      desc: "Every corner of our kingdom is designed to look as good as our waffles taste.",
      icon: <Camera size={28} />,
    },
    {
      title: "Made with Love",
      desc: "Our waffles come loaded with rich toppings, smooth sauces, and bold flavors.",
      icon: <Heart size={28} />,
    },
    {
      title: "Music Always Playing",
      desc: "Good vibes and great tunes to complement every bite of your royal dessert.",
      icon: <Music size={28} />,
    },
    {
      title: "Open Late Nights",
      desc: "Midnight cravings? The castle doors stay open late for your sweet tooth.",
      icon: <Moon size={28} />,
    },
    {
      title: "Royal Service",
      desc: "Experience top-tier hospitality where every guest is treated like royalty.",
      icon: <Star size={28} />,
    },
    {
      title: "Crispy Every Time",
      desc: "Flipping golden waffles to perfection, crispy on the outside, fluffy inside.",
      icon: <Star size={28} />,
    },
  ];

  return (
    <main className="events-page">
      <div className="events-container">

        {/* Hero Section */}
        <section className="events-hero">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            We didn’t open a cafe.<br />
            <span>We built a kingdom.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            When you step into Waffle Castle, you’re entering a world where every moment is savored.
            From casual gatherings to late-night cravings, every waffle is part of a celebration.
          </motion.p>
        </section>

        {/* The Royal Experience / Moments Gallery */}
        <section className="moments-section">
          <div className="section-header">
            <span className="section-pill">Experience the Royal Treatment</span>
            <h2>The Royal <span>Experience</span></h2>
            <p style={{ color: "rgba(43, 18, 6, 0.7)", fontSize: "1.1rem" }}>
              Make Every Moment Delicious at Waffle Castle
            </p>
          </div>

          <div className="moments-grid">
            {moments.map((moment, index) => (
              <div className="moment-card" key={index}>
                <div className="moment-icon">{moment.icon}</div>
                <h3>{moment.title}</h3>
                <p>{moment.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Royal Memories Section */}
        <section className="royal-memories-section" id="royal-memories">
          <div className="section-header">
            <span className="section-pill">Cherished Moments</span>
            <h2>Royal <span>Memories</span></h2>
            <p style={{ color: "rgba(43, 18, 6, 0.7)", fontSize: "1.1rem" }}>
              A gallery of smiles, celebrations, midnight cravings, and golden moments captured across our kingdoms.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="memories-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`memories-filter-btn ${activeFilter === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Memories Cards Grid */}
          <motion.div layout className="memories-grid">
            <AnimatePresence>
              {filteredMemories.map((memory, index) => (
                <motion.div
                  layout
                  key={memory.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                  className="memory-card"
                  onClick={() => setActiveMemoryIndex(index)}
                >
                  <div className="memory-card-img-wrap">
                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="memory-card-img"
                      loading="lazy"
                    />
                    <div className="memory-tag-badge">{memory.category}</div>

                    <div className="memory-card-overlay">
                      <h3 className="memory-card-title">{memory.title}</h3>
                      <p className="memory-card-desc">{memory.caption}</p>
                      <div className="memory-card-meta">
                        <span className="memory-card-location">
                          <MapPin size={14} />
                          {memory.location}
                        </span>
                        <div className="memory-expand-icon" title="View Full Memory">
                          <Maximize2 size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Instagram / Community Invite Banner */}
          <div className="memories-invite-banner">
            <div className="memories-invite-text">
              <h3>Have a Royal Moment with Us?</h3>
              <p>
                Tag <strong>@waffle_castle_official</strong> on Instagram with{" "}
                <strong>#RoyalMemories</strong> to get featured on our wall of fame!
              </p>
            </div>
            <a
              href="https://www.instagram.com/waffle_castle_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="memories-invite-btn"
            >
              <FaInstagram size={18} />
              <span>Share on Instagram</span>
            </a>
          </div>

          {/* Interactive Lightbox Modal */}
          <AnimatePresence>
            {activeMemoryIndex !== null && filteredMemories[activeMemoryIndex] && (
              <motion.div
                className="memory-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveMemoryIndex(null)}
              >
                <motion.div
                  className="memory-lightbox-card"
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="memory-lightbox-close"
                    onClick={() => setActiveMemoryIndex(null)}
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>

                  <div className="memory-lightbox-image-wrap">
                    <img
                      src={filteredMemories[activeMemoryIndex].image}
                      alt={filteredMemories[activeMemoryIndex].title}
                      className="memory-lightbox-image"
                    />
                  </div>

                  <div className="memory-lightbox-info">
                    <div>
                      <div className="memory-lightbox-badges">
                        <span className="memory-lightbox-pill">
                          {filteredMemories[activeMemoryIndex].category}
                        </span>
                        <span className="memory-lightbox-date">
                          {filteredMemories[activeMemoryIndex].date}
                        </span>
                      </div>
                      <h3 className="memory-lightbox-title">
                        {filteredMemories[activeMemoryIndex].title}
                      </h3>
                      <p className="memory-lightbox-desc">
                        {filteredMemories[activeMemoryIndex].caption}
                      </p>
                      <div className="memory-lightbox-location">
                        <MapPin size={16} />
                        <span>{filteredMemories[activeMemoryIndex].location}</span>
                      </div>
                    </div>

                    <div className="memory-lightbox-controls">
                      <button
                        type="button"
                        className="memory-nav-btn prev"
                        onClick={() =>
                          setActiveMemoryIndex((prev) =>
                            prev !== null && prev > 0
                              ? prev - 1
                              : filteredMemories.length - 1
                          )
                        }
                        aria-label="Previous Memory"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <span
                        style={{
                          color: "#d8b493",
                          fontSize: "14px",
                          fontWeight: 700,
                        }}
                      >
                        {activeMemoryIndex + 1} / {filteredMemories.length}
                      </span>
                      <button
                        type="button"
                        className="memory-nav-btn next"
                        onClick={() =>
                          setActiveMemoryIndex((prev) =>
                            prev !== null && prev < filteredMemories.length - 1
                              ? prev + 1
                              : 0
                          )
                        }
                        aria-label="Next Memory"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Event Spotlight */}
        <section className="spotlight-section">
          <div className="section-header">
            <span className="section-pill">Events</span>
            <h2>Past <span>Events</span></h2>
          </div>

          {loading ? (
            <div className="events-loading">
              <div className="spinner"></div>
              <p>Loading royal events...</p>
            </div>
          ) : eventsList.length === 0 ? (
            <div className="empty-events-state">
              <CalendarDays size={48} className="empty-icon" />
              <h3>No spotlight events yet</h3>
              <p>Check back later or reserve your spot below to stay updated!</p>
            </div>
          ) : (
            eventsList.map((event, index) => (
              <div
                className="spotlight-card"
                key={event.id || index}
                style={{ marginBottom: index < eventsList.length - 1 ? "40px" : "0" }}
              >
                <div className="spotlight-content section-title">
                  {event.spotlight_text && (
                    <span className="section-pill">{event.spotlight_text}</span>
                  )}
                  <h2>{event.title}</h2>
                  <p>{event.description}</p>
                  {event.tags && event.tags.length > 0 && (
                    <div className="spotlight-tags">
                      {event.tags.map((tag, tIdx) => (
                        <span key={tIdx}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="spotlight-image">
                  <img src={event.image_url} alt={event.title} />
                </div>
              </div>
            ))
          )}
        </section>


        {/* Reservation Form */}
        <section className="reservation-section">
          <div className="reservation-grid">
            {/* Left Info Content */}
            <motion.div
              className="reservation-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2>Reserve Your <br /><span>Royal Spot</span></h2>
              <p>
                Whether you want to lock in your seat for an upcoming event, ask about a concert night, or just find out what’s dropping next — drop us a note. The castle doors are always open.
              </p>

              <ul className="brand-points">
                <li>
                  <Star size={20} className="point-icon" />
                  <span>Multiple locations across India — Find your nearest castle</span>
                </li>
                <li>
                  <Heart size={20} className="point-icon" />
                  <span>Tag @waffle_castle_official to be featured on our Royal Moments wall</span>
                </li>
                <li>
                  <CalendarDays size={20} className="point-icon" />
                  <span>We'll get back within 24 hours of your submission</span>
                </li>
              </ul>
            </motion.div>

            {/* Right Form Content */}
            <motion.div
              className="reservation-form-container"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="reservation-form">
                {submitted ? (
                  <div className="success-state">
                    <CalendarDays size={60} color="#f6a52a" className="success-icon" />
                    <h3>Request Received!</h3>
                    <p>
                      The castle doors are open. Our team will get back to you within 24 hours to confirm your reservation.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="reset-btn">Send Another Request</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter your name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          className="form-control"
                          placeholder="Enter your phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter your email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Reservation Type</label>
                        <select
                          className="form-control"
                          value={formData.eventType}
                          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        >
                          <option>Table Reservation</option>
                          <option>Private Party</option>
                          <option>Concert Night Query</option>
                          <option>Creator Collab</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Message / Special Requests</label>
                      <textarea
                        className="form-control"
                        placeholder="Tell us about your royal gathering..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>

                    {error && (
                      <p style={{ color: "#c0392b", marginBottom: "12px", fontSize: "14px" }}>
                        ⚠ {error}
                      </p>
                    )}
                    <button type="submit" className="submit-btn" disabled={isSubmitting}>
                      {isSubmitting ? "Sending…" : "Reserve My Spot"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </section>

      </div>
      <Footer />
    </main>
  );
}
