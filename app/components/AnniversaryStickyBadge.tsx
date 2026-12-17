"use client";

import { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Crown, Sparkles, X } from "lucide-react";

const burstParticles = [
  { x: -34, y: -38, delay: 0 },
  { x: 36, y: -32, delay: 0.25 },
  { x: -42, y: 12, delay: 0.5 },
  { x: 40, y: 18, delay: 0.75 },
];

export default function AnniversaryStickyBadge() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const { scrollYProgress } = useScroll();
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  if (isDismissed) {
    return null;
  }

  return (
    <div
      className="anniversary-sticky-wrap"
      aria-label="Waffle Castle 2 Years Anniversary Celebration"
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="anniversary-sticky-popover"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <button
              type="button"
              className="anniversary-popover-close"
              onClick={() => setIsExpanded(false)}
              aria-label="Close anniversary details"
            >
              <X size={14} />
            </button>

            <div className="anniversary-popover-eyebrow">
              <Sparkles size={13} />
              <span>2nd Anniversary Special</span>
            </div>

            <h3 className="anniversary-popover-title">
              2 Royal Years of Waffle Castle
            </h3>

            <p className="anniversary-popover-desc">
              From a single cart in December 2023 to 120+ stores across India.
              Thank you for celebrating two sweet years with us!
            </p>

            <Link
              href="/our-journey"
              className="anniversary-popover-link"
              onClick={() => setIsExpanded(false)}
            >
              Explore Our 2-Year Journey
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="anniversary-sticky-pill"
        initial={{ opacity: 0, y: 40, scale: 0.75 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.5,
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <button
          type="button"
          className="anniversary-sticky-trigger"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
        >
          {/* Floating sparkle particles */}
          <span className="anniversary-sticky-sparkles" aria-hidden="true">
            {burstParticles.map((p, idx) => (
              <motion.span
                key={idx}
                className="anniversary-sticky-sparkle"
                animate={{
                  x: [0, p.x * 0.45, 0],
                  y: [0, p.y * 0.45, 0],
                  opacity: [0.2, 0.95, 0.2],
                  scale: [0.7, 1.15, 0.7],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
              >
                <Sparkles size={10} />
              </motion.span>
            ))}
          </span>

          {/* Rotating 2-Year Seal */}
          <span className="anniversary-sticky-seal">
            <motion.span
              className="anniversary-sticky-ring"
              style={{ rotate: sealRotate }}
              aria-hidden="true"
            />
            <motion.span
              className="anniversary-sticky-crown"
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <Crown size={13} strokeWidth={2.4} />
            </motion.span>
            <span className="anniversary-sticky-num">2</span>
            <span className="anniversary-sticky-yrs">YRS</span>
          </span>

          {/* Label */}
          <span className="anniversary-sticky-text">
            <span className="anniversary-sticky-kicker">Celebrating</span>
            <span className="anniversary-sticky-main">2nd Anniversary</span>
          </span>

          {/* Shimmer sweep */}
          <span className="anniversary-sticky-shimmer" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="anniversary-sticky-dismiss"
          onClick={() => setIsDismissed(true)}
          aria-label="Hide 2nd anniversary badge"
          title="Hide badge"
        >
          <X size={12} />
        </button>
      </motion.div>
    </div>
  );
}
