"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp, Heart } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { AlponaMandala } from "./AlponaArt";

/**
 * Hand-Painted Bengali Gachkouto (Ceremonial Sindoor Box) Flanking Bottom-Left of Arch
 */
function GachkoutoOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footerGachRed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6D0E16" />
          <stop offset="45%" stopColor="#C1212B" />
          <stop offset="100%" stopColor="#5D0A12" />
        </linearGradient>
      </defs>
      {/* Pedestal base */}
      <path
        d="M26 176 L94 176 L86 160 L34 160 Z"
        fill="#B51C26"
        stroke="#F0CE84"
        strokeWidth="2"
      />
      <rect x="24" y="172" width="72" height="6" rx="3" fill="#E3B962" />
      {/* Rounded painted belly with white alpona floral curls */}
      <ellipse
        cx="60"
        cy="132"
        rx="40"
        ry="34"
        fill="url(#footerGachRed)"
        stroke="#F0CE84"
        strokeWidth="2"
      />
      <path
        d="M34 128 C44 114 54 118 60 132 C66 118 76 114 86 128"
        stroke="#FAF5EC"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 142 C46 154 54 150 60 136 C66 150 74 154 84 142"
        stroke="#F0CE84"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="60" cy="132" r="4" fill="#FAF5EC" />
      {/* Neck & tiered crimson-green-gold finial */}
      <path
        d="M36 104 L46 72 L74 72 L84 104 Z"
        fill="url(#footerGachRed)"
        stroke="#F0CE84"
        strokeWidth="1.8"
      />
      <ellipse cx="60" cy="102" rx="28" ry="6" fill="#E3B962" />
      <path
        d="M38 72 Q60 54 82 72 Z"
        fill="#1E6B47"
        stroke="#F0CE84"
        strokeWidth="1.6"
      />
      <ellipse cx="60" cy="56" rx="22" ry="6" fill="#C1212B" stroke="#F0CE84" strokeWidth="1.5" />
      <path
        d="M46 52 L60 14 L74 52 Z"
        fill="url(#footerGachRed)"
        stroke="#F0CE84"
        strokeWidth="1.6"
      />
      <circle cx="60" cy="11" r="6" fill="#F0CE84" />
    </svg>
  );
}

/**
 * Hand-Crafted Ruffled Red-Silk & Bamboo Bengali Kulo Flanking Bottom-Right of Arch
 */
function KuloOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer crimson ruffled Banarasi frill */}
      <path
        d="M22 68 C22 18 128 18 128 68 L138 148 C138 158 126 164 75 164 C24 164 12 158 12 148 Z"
        fill="#B51B25"
        stroke="#F3D79B"
        strokeWidth="2.5"
        strokeDasharray="6 3"
      />
      {/* Silver-gold zari inner trim */}
      <path
        d="M34 72 C34 32 116 32 116 72 L122 144 C122 150 112 154 75 154 C38 154 28 150 28 144 Z"
        fill="#F0D898"
        stroke="#FFF8EA"
        strokeWidth="3"
      />
      {/* Golden woven bamboo center */}
      <path
        d="M40 74 C40 40 110 40 110 74 L115 140 C115 145 106 148 75 148 C44 148 35 145 35 140 Z"
        fill="#E5B73B"
        stroke="#9E1B24"
        strokeWidth="1.5"
      />
      {/* Auspicious Bengali ceremonial symbol painted in crimson */}
      <circle cx="75" cy="70" r="6" fill="#9E1B24" />
      <path
        d="M54 74 C60 88 90 88 96 74"
        stroke="#9E1B24"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M56 112 C62 94 88 94 94 112"
        stroke="#9E1B24"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <g fill="#9E1B24">
        <circle cx="56" cy="126" r="2.8" />
        <circle cx="65" cy="126" r="2.8" />
        <circle cx="75" cy="126" r="2.8" />
        <circle cx="85" cy="126" r="2.8" />
        <circle cx="94" cy="126" r="2.8" />
      </g>
    </svg>
  );
}

export function EpilogueFooter() {
  const { config, lang } = useWedding();
  const isTransparentCutout = config.couple.footerPhotoUrl
    .toLowerCase()
    .endsWith(".png");
  const isIllustration =
    config.couple.footerPhotoUrl.startsWith("/illustrations/") &&
    !isTransparentCutout;

  return (
    <footer
      className="relative overflow-hidden text-[#FAF5EC] pt-20 pb-24 sm:py-24 px-5 sm:px-10"
      style={{
        background:
          "radial-gradient(circle at 50% 18%, #77101D 0%, #560912 54%, #37040A 100%)",
      }}
    >
      {/* Subtle Rotating Gold Alpona Watermark */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2">
        <AlponaMandala
          className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] animate-slow-spin"
          strokeColor="#F0D395"
          opacity={0.1}
        />
      </div>

      {/* Decorative Floating Gold & Ivory Petal Accents */}
      <span
        className="pointer-events-none absolute top-24 left-[12%] w-3 h-2 rounded-full bg-[#F0CE84]/65 rotate-45"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-36 right-[14%] w-3.5 h-2 rounded-full bg-[#FAF5EC]/55 -rotate-12"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-40 left-[18%] w-3 h-2 rounded-full bg-[#E29A21]/70 rotate-12"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-32 right-[16%] w-2.5 h-2.5 rounded-full bg-[#FAF5EC]/50"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Arched Gold-Framed Couple Portrait with Flanking Gachkouto & Kulo */}
        <div
          className={`relative mx-auto pt-2 pb-4 ${
            isTransparentCutout
              ? "w-[300px] sm:w-[428px]"
              : "w-[270px] sm:w-[380px]"
          }`}
        >
          {isTransparentCutout ? (
            <div className="relative aspect-[1/1.02] w-full">
              <Image
                src={config.couple.footerPhotoUrl}
                alt={`${config.couple.groom.firstName.en} & ${config.couple.bride.firstName.en}`}
                fill
                sizes="(max-width: 640px) 300px, 428px"
                className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(18,1,4,0.55)]"
              />
            </div>
          ) : (
            <div className="relative aspect-[5/4] w-full rounded-t-[190px] rounded-b-xl border-2 border-[#E6C275] bg-[#FAF5EC] p-2 shadow-[0_24px_65px_rgba(24,2,5,0.52)] overflow-hidden">
              <div className="relative w-full h-full rounded-t-[180px] rounded-b-lg overflow-hidden bg-[#FAF5EC]">
                <Image
                  src={config.couple.footerPhotoUrl}
                  alt={`${config.couple.groom.firstName.en} & ${config.couple.bride.firstName.en}`}
                  fill
                  sizes="(max-width: 640px) 270px, 380px"
                  className={
                    isIllustration
                      ? "object-contain illustration-blend"
                      : "object-cover object-[49%_22%]"
                  }
                />
              </div>
            </div>
          )}

          {/* Left Flanking Gachkouto Sindoor Box */}
          <GachkoutoOrnament
            className={`absolute pointer-events-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)] h-auto ${
              isTransparentCutout
                ? "bottom-0 -left-2 sm:-left-[1.7rem] w-[4.5rem] sm:w-[5.9rem]"
                : "-bottom-2 -left-10 sm:-left-16 w-24 sm:w-32"
            }`}
          />

          {/* Right Flanking Ruffled Red-Bordered Kulo */}
          <KuloOrnament
            className={`absolute pointer-events-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)] h-auto ${
              isTransparentCutout
                ? "bottom-0 -right-4 sm:-right-[2.25rem] w-[5.6rem] sm:w-[7.3rem]"
                : "-bottom-3 -right-10 sm:-right-16 w-28 sm:w-36"
            }`}
          />
        </div>

        {/* Eyebrow: শেষের মিষ্টি কথাটি */}
        <p
          className={`mt-8 text-xs sm:text-sm tracking-[0.2em] text-[#F7DFC2]/90 ${
            lang === "bn" ? "font-bn tracking-normal text-base" : "uppercase"
          }`}
        >
          {config.epilogue.eyebrow[lang]}
        </p>

        {/* Poetic Gold Calligraphic Closing Quote */}
        <blockquote
          className={`mt-4 text-[#F2CD7E] max-w-3xl mx-auto whitespace-pre-line ${
            lang === "bn"
              ? "font-bn font-bold text-xl sm:text-3xl md:text-[2.1rem] leading-[1.55]"
              : "font-editorial italic font-medium text-2xl sm:text-4xl md:text-[2.65rem] leading-[1.35]"
          }`}
        >
          “{config.epilogue.quote[lang].replace(/\\n/g, "\n")}”
        </blockquote>

        {/* Awaiting Signature */}
        <div className="mt-9 flex flex-col items-center">
          <p
            className={`text-sm text-[#FAF5EC]/80 ${
              lang === "bn" ? "font-bn text-base" : "font-editorial italic text-lg"
            }`}
          >
            {config.epilogue.awaitingLabel[lang]}
          </p>
          <p
            className={`mt-1.5 inline-flex items-center gap-2 text-2xl sm:text-3xl text-[#FFF9EE] ${
              lang === "bn"
                ? "font-bn font-bold"
                : "font-editorial font-semibold tracking-wide"
            }`}
          >
            <span>{config.epilogue.familySignature[lang]}</span>
            <Heart className="w-6 h-6 text-[#E53935] fill-[#E53935] drop-shadow-sm" />
          </p>
          <p
            className={`mt-2 text-[11px] text-[#F0CE84]/75 ${
              lang === "bn"
                ? "font-bn text-xs tracking-normal"
                : "uppercase tracking-[0.26em]"
            }`}
          >
            {config.weddingDate.displayDate[lang]} · {config.couple.hashtag}
          </p>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="mt-12 pt-7 border-t border-[#FAF5EC]/18 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EC]/68">
          <p>{config.epilogue.creditLine}</p>

          <a
            href="#hero"
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D395]/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#FAF5EC]/90 hover:border-[#F0D395] hover:text-[#F0D395] transition-colors"
          >
            <span>{lang === "bn" ? "উপরে যান" : "Back to Top"}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
