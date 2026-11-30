"use client";
import Link from "next/link";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function StoreSection() {
  return (
    <section className="store-section">
      <div className="store-wrap section-title">
        <motion.div
          className="store-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.35 }}
        >
          <h2>
            Around
            <span> the corner</span>
          </h2>

          <p>
            Thinking waffles? <br />
            Find a Waffle Castle store nearby to cure your cravings.
          </p>

          <Link
            href="/castle-locator"
            className="find-store-btn flex items-center gap-2"
          >
            Find Store
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        <motion.div
          className="store-right"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: false, amount: 0.35 }}
        >
          <div className="store-img-frame">
            <img
              src="/images/waffle-castle-india-stores-banner.jpg"
              alt="Waffle Castle outlets across India"
              className="store-pin"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="delivery-container"
        initial={{ x: "-20%", opacity: 1 }}
        whileInView={{ x: "120%", opacity: 1 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        {/* <div className="scooty-wrapper">
          <img src="/images/Scooty.gif" alt="Waffle Castle delivery scooter illustration" className="scooty-gif" />
          <img src="/images/menu-mini.png" alt="Waffle Castle mini pancakes and waffle box" className="waffle-cargo" />
        </div> */}
      </motion.div>
    </section>
  );
}