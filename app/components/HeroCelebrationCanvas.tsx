"use client";

import { useEffect, useRef } from "react";

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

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
}

interface RisingPiece {
  x: number;
  y: number;
  vy: number;
  vx: number;
  w: number;
  h: number;
  color: string;
  alpha: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  isEmber: boolean;
}

const CELEBRATION_COLORS = [
  "#f6a52a",
  "#ffd56b",
  "#fff4cc",
  "#ff7b54",
  "#ffb26b",
  "#ffe066",
];

function pickColor(): string {
  return CELEBRATION_COLORS[
    Math.floor(Math.random() * CELEBRATION_COLORS.length)
  ];
}

export default function HeroCelebrationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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
    const risingPieces: RisingPiece[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnRisingPiece = (randomY = false) => {
      const isEmber = Math.random() < 0.55;
      risingPieces.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
        vy: -(0.75 + Math.random() * 1.45),
        vx: (Math.random() - 0.5) * 0.35,
        w: isEmber ? 2 + Math.random() * 2.5 : 5 + Math.random() * 5,
        h: isEmber ? 2 + Math.random() * 2.5 : 8 + Math.random() * 6,
        color: pickColor(),
        alpha: isEmber ? 0.45 + Math.random() * 0.45 : 0.45 + Math.random() * 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.06,
        swayPhase: Math.random() * Math.PI * 2,
        isEmber,
      });
    };

    const launchRocket = (preferredX?: number) => {
      const startX =
        preferredX !== undefined
          ? preferredX
          : width * (0.12 + Math.random() * 0.76);
      rockets.push({
        x: startX,
        y: height + 8,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(7.2 + Math.random() * 2.8),
        targetY: height * (0.16 + Math.random() * 0.32),
        color: pickColor(),
        trail: [],
      });
    };

    const explodeRocket = (rocket: Rocket) => {
      const count = 58 + Math.floor(Math.random() * 24);
      const baseColor = rocket.color;
      const accentColor = pickColor();

      // Outer grand burst
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 2.0 + Math.random() * 5.2;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? accentColor : baseColor,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.01,
          size: 1.8 + Math.random() * 2.4,
          twinkle: Math.random() < 0.45,
        });
      }

      // Inner shimmering ring
      const innerCount = 22;
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount;
        const speed = 0.9 + Math.random() * 1.8;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: "#fff8d4",
          alpha: 1,
          decay: 0.014 + Math.random() * 0.01,
          size: 1.4 + Math.random() * 1.5,
          twinkle: true,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const initialPieces = Math.min(54, Math.max(28, Math.floor(width / 24)));
    for (let i = 0; i < initialPieces; i++) {
      spawnRisingPiece(true);
    }

    // Grand opening salvo
    launchRocket(width * 0.18);
    launchRocket(width * 0.82);
    const secondBurstTimer = window.setTimeout(() => {
      launchRocket(width * 0.34);
      launchRocket(width * 0.66);
    }, 380);

    let lastLaunch = performance.now();
    let nextLaunchDelay = 750;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Frequent grand firework salvos
      if (now - lastLaunch > nextLaunchDelay) {
        launchRocket();
        launchRocket();
        if (Math.random() < 0.55) {
          launchRocket();
        }
        lastLaunch = now;
        nextLaunchDelay = 680 + Math.random() * 520;
      }

      // Rising confetti & golden embers from bottom
      for (let i = risingPieces.length - 1; i >= 0; i--) {
        const p = risingPieces[i];
        p.swayPhase += 0.03;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Fade near top of hero
        const topFade = p.y < height * 0.25 ? Math.max(0, p.y / (height * 0.25)) : 1;
        ctx.save();
        ctx.globalAlpha = p.alpha * topFade;
        ctx.fillStyle = p.color;

        if (p.isEmber) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.w * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();

        if (p.y < -20) {
          risingPieces.splice(i, 1);
          spawnRisingPiece(false);
        }
      }

      // Update & draw firework rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.04; // slight gravity

        // Draw trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.save();
          ctx.globalAlpha = ratio * 0.65;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 * ratio + 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Rocket head
        ctx.save();
        ctx.fillStyle = "#fff8d4";
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.965;
        s.vy *= 0.965;
        s.vy += 0.055; // gravity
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
        ctx.shadowBlur = 10;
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
      clearTimeout(secondBurstTimer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-celebration-canvas" aria-hidden="true" />;
}
