"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, PartyPopper, Sparkles } from "lucide-react";
import HeroCelebrationCanvas from "./HeroCelebrationCanvas";

interface FloatingSideItem {
  id: string;
  kind: "bag" | "pill" | "medallion" | "crown" | "popper";
  text?: string;
  xOffset: string;
  duration: number;
  delay: number;
  sway: number;
  scale?: number;
}

const LEFT_STREAM_ITEMS: FloatingSideItem[] = [
  { id: "l-bag-1", kind: "bag", xOffset: "22%", duration: 9.5, delay: 0, sway: 14, scale: 1 },
  { id: "l-pill-1", kind: "pill", text: "2 Glorious Years", xOffset: "10%", duration: 11, delay: 2.1, sway: -12 },
  { id: "l-crown-1", kind: "crown", xOffset: "58%", duration: 8.5, delay: 1.2, sway: 10 },
  { id: "l-med-1", kind: "medallion", text: "2 YRS", xOffset: "36%", duration: 10.5, delay: 4.2, sway: -14 },
  { id: "l-popper-1", kind: "popper", xOffset: "14%", duration: 9, delay: 6.0, sway: 12 },
  { id: "l-pill-2", kind: "pill", text: "120+ Castles", xOffset: "44%", duration: 11.5, delay: 7.5, sway: -10 },
];

const RIGHT_STREAM_ITEMS: FloatingSideItem[] = [
  { id: "r-bag-1", kind: "bag", xOffset: "52%", duration: 10, delay: 0.8, sway: -14, scale: 1 },
  { id: "r-pill-1", kind: "pill", text: "2nd Anniversary", xOffset: "18%", duration: 11, delay: 2.8, sway: 12 },
  { id: "r-med-1", kind: "medallion", text: "2 YRS", xOffset: "62%", duration: 9.2, delay: 1.5, sway: -10 },
  { id: "r-crown-1", kind: "crown", xOffset: "26%", duration: 8.8, delay: 4.8, sway: 14 },
  { id: "r-popper-1", kind: "popper", xOffset: "48%", duration: 9.6, delay: 6.4, sway: -12 },
  { id: "r-pill-2", kind: "pill", text: "Endless Cravings", xOffset: "14%", duration: 11.5, delay: 8.0, sway: 10 },
];

function CelebrationBagSvg({ idSuffix }: { idSuffix: string }) {
  const gradId = `heroBagGold-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hero-side-bag-svg"
    >
      <path
        d="M22 22V16C22 10.477 26.477 6 32 6C37.523 6 42 10.477 42 16V22"
        stroke="#ffd56b"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M11 22H53L57 60C57.4 63.6 54.6 66.5 51 66.5H13C9.4 66.5 6.6 63.6 7 60L11 22Z"
        fill={`url(#${gradId})`}
        stroke="#fff4cc"
        strokeWidth="2"
      />
      <path d="M11 22H53L51 30H13L11 22Z" fill="#4a210d" fillOpacity="0.28" />
      <circle cx="32" cy="46" r="12.5" fill="#2b1206" />
      <text
        x="32"
        y="50.5"
        textAnchor="middle"
        fill="#ffd56b"
        fontSize="14"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
      >
        2
      </text>
      <defs>
        <linearGradient
          id={gradId}
          x1="12"
          y1="22"
          x2="52"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffe28a" />
          <stop offset="0.55" stopColor="#f6a52a" />
          <stop offset="1" stopColor="#d47814" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function renderSideItemContent(item: FloatingSideItem) {
  switch (item.kind) {
    case "bag":
      return (
        <div className="hero-side-bag">
          <Sparkles className="hero-side-bag-sparkle" size={14} />
          <CelebrationBagSvg idSuffix={item.id} />
        </div>
      );
    case "pill":
      return (
        <div className="hero-side-pill">
          <Sparkles size={13} />
          <span>{item.text}</span>
        </div>
      );
    case "medallion":
      return (
        <div className="hero-side-medallion">
          <Crown size={12} strokeWidth={2.4} />
          <strong>2</strong>
          <span>YRS</span>
        </div>
      );
    case "crown":
      return (
        <div className="hero-side-icon-orb">
          <Crown size={22} strokeWidth={2.2} />
        </div>
      );
    case "popper":
      return (
        <div className="hero-side-icon-orb">
          <PartyPopper size={21} strokeWidth={2.2} />
        </div>
      );
  }
}

export default function HeroSection() {
  return (
    <section className="hero">
      <video
        className="hero-video"
        src="/videos/Gems_waffle-copy.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="hero-overlay" />
      <HeroCelebrationCanvas />

      {/* Left Rising Anniversary Stream */}
      <div className="hero-side-stream left" aria-hidden="true">
        {LEFT_STREAM_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            className="hero-side-floater"
            style={{ left: item.xOffset }}
            initial={{ y: "105vh", opacity: 0, rotate: -6 }}
            animate={{
              y: ["105vh", "-18vh"],
              x: [0, item.sway, -item.sway * 0.6, 0],
              opacity: [0, 0.95, 0.95, 0],
              rotate: [-6, 6, -4, 4],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {renderSideItemContent(item)}
          </motion.div>
        ))}
      </div>

      {/* Right Rising Anniversary Stream */}
      <div className="hero-side-stream right" aria-hidden="true">
        {RIGHT_STREAM_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            className="hero-side-floater"
            style={{ left: item.xOffset }}
            initial={{ y: "105vh", opacity: 0, rotate: 6 }}
            animate={{
              y: ["105vh", "-18vh"],
              x: [0, item.sway, -item.sway * 0.6, 0],
              opacity: [0, 0.95, 0.95, 0],
              rotate: [6, -6, 4, -4],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {renderSideItemContent(item)}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="script-text">Waffle Castle</p>

        <h1>
          TASTE THE <br />
          <span>ROYAL WAFFLE</span>
        </h1>

        <p className="desc">
          Indulge in the rich taste of our signature Royal Waffle, crafted to
          perfection with premium ingredients. Crispy on the outside and soft on
          the inside, every bite delivers a delightful blend of flavor and
          texture.
        </p>

        <Link
          href="/royal-products"
          className="cta-btn flex items-center gap-2"
        >
          Explore Our Menu
          <ArrowRight size={20} />
        </Link>
      </motion.div>
    </section>
  );
}
