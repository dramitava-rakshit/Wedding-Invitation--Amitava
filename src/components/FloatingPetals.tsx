"use client";

import React, { useEffect, useRef } from "react";
import { useWedding } from "@/context/WeddingContext";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  kind: "shiuli" | "marigold" | "gold";
  alpha: number;
}

export function FloatingPetals() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { config, hasEntered } = useWedding();

  useEffect(() => {
    if (!config.templateSettings.enableFloatingPetals || !hasEntered) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const count = width < 768 ? 16 : 26;
    const kinds: Petal["kind"][] = ["shiuli", "marigold", "gold", "shiuli"];
    const petals: Petal[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.28 + Math.random() * 0.45,
      size: 3.5 + Math.random() * 5,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.014,
      swayPhase: Math.random() * Math.PI * 2,
      kind: kinds[i % kinds.length],
      alpha: 0.28 + Math.random() * 0.34,
    }));

    let tick = 0;

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.x += p.vx + Math.sin(tick + p.swayPhase) * 0.32;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;

        if (p.kind === "shiuli") {
          // Iconic Bengali white Shiuli petal with tiny orange stalk
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = "rgba(198,146,58,0.28)";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#E06D22";
          ctx.beginPath();
          ctx.arc(0, p.size * 0.72, p.size * 0.24, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "marigold") {
          // Saffron marigold petal
          ctx.fillStyle = "#E59A1F";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.45, p.size * 0.9, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Delicate antique gold dust sparkle
          ctx.fillStyle = "#C6923A";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [config.templateSettings.enableFloatingPetals, hasEntered]);

  if (!config.templateSettings.enableFloatingPetals) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    />
  );
}
