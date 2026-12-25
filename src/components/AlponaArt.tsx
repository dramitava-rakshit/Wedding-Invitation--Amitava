"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Intricate Traditional Bengali Alpona Lotus Mandala SVG
 */
export function AlponaMandala({
  className = "w-64 h-64",
  strokeColor = "currentColor",
  opacity = 0.22,
}: {
  className?: string;
  strokeColor?: string;
  opacity?: number;
}) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Outer scalloped alpona dots & rings */}
      <circle
        cx="200"
        cy="200"
        r="190"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeDasharray="3 6"
      />
      <circle cx="200" cy="200" r="176" stroke={strokeColor} strokeWidth="0.7" />
      <circle cx="200" cy="200" r="126" stroke={strokeColor} strokeWidth="0.8" />
      <circle
        cx="200"
        cy="200"
        r="74"
        stroke={strokeColor}
        strokeWidth="0.8"
        strokeDasharray="2 4"
      />

      {/* 16 outer lotus petals */}
      {petals.map((angle) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 24 C212 52 216 74 200 94 C184 74 188 52 200 24 Z"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <path
            d="M200 36 C206 54 208 68 200 82 C192 68 194 54 200 36 Z"
            stroke={strokeColor}
            strokeWidth="0.6"
          />
          <circle cx="200" cy="14" r="2.2" fill={strokeColor} />
        </g>
      ))}

      {/* 8 middle paisley / kalka flourishes */}
      {innerPetals.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 80 C222 108 222 132 200 156 C178 132 178 108 200 80 Z"
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          <circle cx="200" cy="116" r="4" stroke={strokeColor} strokeWidth="0.9" />
          <circle cx="200" cy="116" r="1.4" fill={strokeColor} />
        </g>
      ))}

      {/* Core sacred lotus */}
      <circle cx="200" cy="200" r="32" stroke={strokeColor} strokeWidth="1" />
      <circle cx="200" cy="200" r="18" stroke={strokeColor} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="5" fill={strokeColor} />
    </svg>
  );
}

/**
 * Circular rotating typography seal (React Bits CircularText inspired)
 */
export function CircularSealText({
  text = "SHUBHO BIBAHO • শুভ বিবাহ •",
  size = 212,
  className = "",
  color = "currentColor",
}: {
  text?: string;
  size?: number;
  className?: string;
  color?: string;
}) {
  const reactId = React.useId().replace(/:/g, "");
  const id = `circle-seal-${reactId}`;
  const pathRadius = 80;
  const cardinals = [0, 45, 90, 135, 180, 225, 270, 315];
  const coreText = text.replace(/^[•·\s]+|[•·\s]+$/g, "").trim();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={`animate-slow-spin select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Path starts at 9 o'clock so 25% is top center (12 o'clock) and 75% is bottom center (6 o'clock) */}
        <path
          id={id}
          d={`M ${100 - pathRadius}, 100 a ${pathRadius},${pathRadius} 0 1,1 ${pathRadius * 2},0 a ${pathRadius},${pathRadius} 0 1,1 -${pathRadius * 2},0`}
        />
      </defs>

      {/* Recreated concentric heritage seal rings */}
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="none"
        stroke={color}
        strokeWidth="0.7"
        strokeOpacity="0.45"
        strokeDasharray="2.5 5"
      />
      <circle
        cx="100"
        cy="100"
        r="91"
        fill="none"
        stroke={color}
        strokeWidth="0.6"
        strokeOpacity="0.32"
      />
      <circle
        cx="100"
        cy="100"
        r="69"
        fill="none"
        stroke={color}
        strokeWidth="0.65"
        strokeOpacity="0.35"
      />
      {cardinals.map((angle) => (
        <circle
          key={angle}
          cx="100"
          cy="5"
          r="1.35"
          fill={color}
          fillOpacity="0.6"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}

      {/* Symmetrical dot separators at 9 o'clock & 3 o'clock (exact midpoints between halves) */}
      <circle cx={100 - pathRadius} cy="100" r="1.8" fill={color} fillOpacity="0.9" />
      <circle cx={100 + pathRadius} cy="100" r="1.8" fill={color} fillOpacity="0.9" />

      <text
        fill={color}
        fontSize="8.6"
        letterSpacing="1.05"
        dominantBaseline="central"
        textAnchor="middle"
        className="font-ui uppercase font-medium"
      >
        <textPath href={`#${id}`} startOffset="25%">
          {coreText}
        </textPath>
      </text>
      <text
        fill={color}
        fontSize="8.6"
        letterSpacing="1.05"
        dominantBaseline="central"
        textAnchor="middle"
        className="font-ui uppercase font-medium"
      >
        <textPath href={`#${id}`} startOffset="75%">
          {coreText}
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Scroll-animated Alpona Flourish Divider (GSAP stroke-dashoffset draw)
 */
export function AlponaDivider({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement>("path.draw-path");
    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: svg,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, svg);
    return () => ctx.revert();
  }, []);

  return (
    <div className={`w-full flex items-center justify-center py-6 ${className}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 520 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[460px] h-auto text-[var(--color-gold)]"
        aria-hidden="true"
      >
        <path
          className="draw-path"
          d="M12 22 C80 22 140 22 212 22"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <path
          className="draw-path"
          d="M508 22 C440 22 380 22 308 22"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        {/* Left & right lotus curls */}
        <path
          className="draw-path"
          d="M212 22 C226 10 240 10 250 22 C240 34 226 34 212 22 Z"
          stroke="var(--color-sindoor)"
          strokeWidth="1.15"
        />
        <path
          className="draw-path"
          d="M308 22 C294 10 280 10 270 22 C280 34 294 34 308 22 Z"
          stroke="var(--color-sindoor)"
          strokeWidth="1.15"
        />
        {/* Central diamond bindi */}
        <path
          className="draw-path"
          d="M260 6 L271 22 L260 38 L249 22 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="260" cy="22" r="3.4" fill="var(--color-sindoor)" />
        <circle cx="195" cy="22" r="2" fill="currentColor" fillOpacity="0.7" />
        <circle cx="325" cy="22" r="2" fill="currentColor" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * Sacred Ganthchhora (Ceremonial Marriage Knot) Vector Motif
 */
export function GanthchhoraKnot({ className = "w-20 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 36 C28 10 46 14 60 36 C74 58 92 62 112 36"
        stroke="var(--color-sindoor)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M8 36 C28 62 46 58 60 36 C74 14 92 10 112 36"
        stroke="var(--color-gold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 3"
      />
      <circle
        cx="60"
        cy="36"
        r="11"
        fill="#FAF5EC"
        stroke="var(--color-sindoor)"
        strokeWidth="1.8"
      />
      <circle cx="60" cy="36" r="4.5" fill="var(--color-gold)" />
    </svg>
  );
}

/**
 * Corner Heritage Filigree Ornament for editorial frames
 */
export function CornerFiligree({
  className = "w-10 h-10",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={{ transform: `scale(${sx}, ${sy})` }}
      aria-hidden="true"
    >
      <path
        d="M2 46 L2 14 C2 7 7 2 14 2 L46 2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M8 38 L8 16 C8 11.5 11.5 8 16 8 L38 8"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <circle cx="15" cy="15" r="2.2" fill="currentColor" />
    </svg>
  );
}
