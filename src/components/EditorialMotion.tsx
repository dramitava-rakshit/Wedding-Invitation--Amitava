"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Monumental Editorial Split-Word Kinetic Heading (GSAP ScrollTrigger)
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const spans = el.querySelectorAll(".split-word-inner");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { yPercent: 112, opacity: 0, rotateZ: 1.5 },
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 1.05,
          delay,
          stagger: 0.065,
          ease: "power4.out",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, immediate]);

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em] last:mr-0"
          >
            <span className="split-word-inner inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/**
 * 3D Perspective Tilt Editorial Frame (React Bits / Aceternity TiltedCard inspired)
 */
export function TiltFrame({
  children,
  className = "",
  maxTilt = 6,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = x * maxTilt * 2;
    const rotX = -y * maxTilt * 2;
    setTransform(
      `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`
    );
  };

  const handleLeave = () => {
    setTransform(
      "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Subtle Magnetic Button (Skiper UI / 21st.dev inspired)
 */
export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/**
 * Kinetic Editorial Bengali + English Typography Marquee Ribbon
 */
export function EditorialMarquee({ items }: { items: string[] }) {
  const duplicated = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-y border-[var(--color-hairline)] bg-[#F3EADC]/80 py-3.5 select-none">
      <div className="animate-editorial-marquee flex items-center gap-10 whitespace-nowrap">
        {duplicated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-10 text-xs sm:text-sm tracking-[0.26em] uppercase text-[#5C4F45]"
          >
            <span className={/[\u0980-\u09FF]/.test(item) ? "font-bn text-base tracking-normal font-medium text-[var(--color-sindoor)]" : "font-editorial italic text-base tracking-[0.14em]"}>
              {item}
            </span>
            <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Scroll-Linked Reading Progress Thread (Kantha Gold Thread along top)
 */
export function EditorialProgressThread() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = barRef.current;
      if (!el) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      el.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-[var(--color-gold)] via-[var(--color-sindoor)] to-[var(--color-gold)] transition-[width] duration-75"
        style={{ width: "0%" }}
      />
    </div>
  );
}
