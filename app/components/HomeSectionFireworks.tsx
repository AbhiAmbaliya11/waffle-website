"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

export type FireworkStyle =
  | "chrysanthemum"
  | "willow"
  | "spiral"
  | "starburst"
  | "finale";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  twinkle: boolean;
  gravity?: number;
  drag?: number;
}

const SECTION_FIREWORK_COLORS = [
  "#f59e0b",
  "#e85a3f",
  "#d97706",
  "#f43f5e",
  "#fb923c",
  "#facc15",
];

function pickColor(): string {
  return SECTION_FIREWORK_COLORS[
    Math.floor(Math.random() * SECTION_FIREWORK_COLORS.length)
  ];
}

interface HomeSectionFireworksProps {
  children: ReactNode;
  burstDelayMs?: number;
  burstLayout?: "corners" | "center" | "all";
  fireworkStyle?: FireworkStyle;
}

export default function HomeSectionFireworks({
  children,
  burstDelayMs = 0,
  burstLayout = "corners",
  fireworkStyle = "finale",
}: HomeSectionFireworksProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const resize = () => {
      width = wrap.clientWidth || window.innerWidth;
      height = wrap.clientHeight || 500;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launchRocket = (side?: "left" | "right") => {
      const startX =
        side === "left"
          ? width * (0.06 + Math.random() * 0.2)
          : side === "right"
          ? width * (0.74 + Math.random() * 0.2)
          : width * (0.08 + Math.random() * 0.84);

      rockets.push({
        x: startX,
        y: height - 10,
        vx: (Math.random() - 0.5) * 1.3,
        vy: -(Math.min(9.5, Math.max(5.8, height * 0.013)) + Math.random() * 2),
        targetY: height * (0.14 + Math.random() * 0.34),
        color: pickColor(),
        trail: [],
      });
    };

    const resolveStyle = (): Exclude<FireworkStyle, "finale"> => {
      if (fireworkStyle !== "finale") return fireworkStyle;
      const styles: Exclude<FireworkStyle, "finale">[] = [
        "chrysanthemum",
        "willow",
        "spiral",
        "starburst",
      ];
      return styles[Math.floor(Math.random() * styles.length)];
    };

    const explodeAt = (x: number, y: number, primaryColor?: string) => {
      const style = resolveStyle();
      const baseColor = primaryColor || pickColor();
      const accentColor = pickColor();

      if (style === "willow") {
        const count = 44 + Math.floor(Math.random() * 14);
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
          const speed = 1.4 + Math.random() * 3.4;
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.6,
            color: i % 4 === 0 ? "#facc15" : "#f59e0b",
            alpha: 1,
            decay: 0.007 + Math.random() * 0.006,
            size: 2.0 + Math.random() * 1.8,
            twinkle: true,
            gravity: 0.075,
            drag: 0.975,
          });
        }
        return;
      }

      if (style === "spiral") {
        const arms = 3;
        const perArm = 18;
        const baseSpin = Math.random() * Math.PI * 2;
        for (let arm = 0; arm < arms; arm++) {
          const armAngle = baseSpin + (Math.PI * 2 * arm) / arms;
          for (let j = 0; j < perArm; j++) {
            const t = j / perArm;
            const angle = armAngle + t * 1.65;
            const speed = 1.2 + t * 4.4;
            sparks.push({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              color: j % 2 === 0 ? baseColor : accentColor,
              alpha: 0.98,
              decay: 0.011 + Math.random() * 0.009,
              size: 1.8 + (1 - t) * 1.8,
              twinkle: j % 3 === 0,
              gravity: 0.04,
              drag: 0.968,
            });
          }
        }
        return;
      }

      if (style === "starburst") {
        const points = 8;
        const total = 56;
        for (let i = 0; i < total; i++) {
          const angle = (Math.PI * 2 * i) / total;
          const starFactor = 0.55 + 0.45 * Math.abs(Math.cos((points * angle) / 2));
          const speed = (1.6 + Math.random() * 3.8) * starFactor;
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: i % 2 === 0 ? "#facc15" : baseColor,
            alpha: 1,
            decay: 0.011 + Math.random() * 0.009,
            size: 2.0 + starFactor * 1.8,
            twinkle: true,
            gravity: 0.045,
            drag: 0.965,
          });
        }
        return;
      }

      // Default: chrysanthemum (dense dual-ring burst)
      const count = 48 + Math.floor(Math.random() * 20);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.8 + Math.random() * 4.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? accentColor : baseColor,
          alpha: 0.98,
          decay: 0.01 + Math.random() * 0.01,
          size: 1.9 + Math.random() * 2.3,
          twinkle: Math.random() < 0.45,
        });
      }

      const innerCount = 18;
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount;
        const speed = 0.8 + Math.random() * 1.6;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: "#facc15",
          alpha: 0.95,
          decay: 0.015 + Math.random() * 0.01,
          size: 1.5 + Math.random() * 1.4,
          twinkle: true,
        });
      }
    };

    const burstTopCorners = () => {
      explodeAt(
        width * (0.08 + Math.random() * 0.1),
        height * (0.12 + Math.random() * 0.14)
      );
      explodeAt(
        width * (0.82 + Math.random() * 0.1),
        height * (0.12 + Math.random() * 0.14)
      );
    };

    const burstCenter = () => {
      explodeAt(
        width * (0.38 + Math.random() * 0.24),
        height * (0.18 + Math.random() * 0.26)
      );
    };

    const triggerLayoutBursts = () => {
      if (burstLayout === "corners" || burstLayout === "all") {
        burstTopCorners();
      }
      if (burstLayout === "center" || burstLayout === "all") {
        burstCenter();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const openTimer = window.setTimeout(() => {
      triggerLayoutBursts();
      launchRocket("left");
      launchRocket("right");
      if (burstLayout === "center" || burstLayout === "all") {
        launchRocket();
      }
    }, burstDelayMs);

    let lastLaunch = performance.now();
    let nextLaunchDelay = 780 + Math.random() * 420;
    let lastCornerBurst = performance.now();
    let nextCornerDelay = 1350 + Math.random() * 650;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastCornerBurst > nextCornerDelay) {
        triggerLayoutBursts();
        lastCornerBurst = now;
        nextCornerDelay = 1350 + Math.random() * 750;
      }

      if (now - lastLaunch > nextLaunchDelay) {
        launchRocket("left");
        launchRocket("right");
        if (Math.random() < 0.5) {
          launchRocket();
        }
        lastLaunch = now;
        nextLaunchDelay = 720 + Math.random() * 580;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.save();
          ctx.globalAlpha = ratio * 0.65;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4 * ratio + 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.save();
        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -0.6) {
          explodeAt(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const drag = s.drag ?? 0.965;
        const gravity = s.gravity ?? 0.05;
        s.vx *= drag;
        s.vy *= drag;
        s.vy += gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle ? 0.55 + Math.random() * 0.45 : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(openTimer);
      window.removeEventListener("resize", resize);
    };
  }, [isVisible, burstDelayMs, burstLayout, fireworkStyle]);

  return (
    <div ref={wrapRef} className="home-section-fireworks-wrap">
      {children}
      <canvas
        ref={canvasRef}
        className="home-section-fireworks-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
