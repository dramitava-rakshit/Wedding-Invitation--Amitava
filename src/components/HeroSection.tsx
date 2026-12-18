"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { AlponaMandala, CornerFiligree } from "./AlponaArt";
import { EditorialMarquee, SplitHeading, TiltFrame } from "./EditorialMotion";

export function HeroSection() {
  const { config, lang, hasEntered } = useWedding();
  const bride = config.couple.bride;
  const groom = config.couple.groom;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-22 pb-0 paper-grain overflow-hidden"
    >
      {/* Subtle Architectural Hairline Grid Lines */}
      <div
        className="pointer-events-none absolute inset-y-0 left-4 sm:left-10 w-px bg-[var(--color-hairline)] hidden lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-4 sm:right-10 w-px bg-[var(--color-hairline)] hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-10 pt-1 pb-8">
        {/* Top Editorial Dateline Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--color-hairline)] py-2.5 text-[11px] uppercase tracking-[0.26em] text-[#5C4F45]"
        >
          <span className={lang === "bn" ? "font-bn text-sm tracking-normal" : ""}>
            {config.hero.eyebrow[lang]}
          </span>
          <span className="font-bn text-sm text-[var(--color-sindoor)] tracking-normal font-medium">
            {config.weddingDate.bengaliPanjikaDate}
          </span>
          <span className={lang === "bn" ? "font-bn text-sm tracking-normal" : ""}>
            {config.hero.cityBadge[lang]}
          </span>
        </motion.div>

        {/* Monumental Editorial Typography + Fine-Art Shubho Drishti Centerpiece */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center">
          {/* Left Editorial Column: Monumental Names & Shloka */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <p className="font-bn text-[var(--color-sindoor)] text-base sm:text-lg mb-3">
              ॥ {config.prologue.mantra.replace(/॥/g, "").trim()} ॥
            </p>

            {/* Monumental Oversized Display Title */}
            {hasEntered && (
              <div className="w-full">
                <SplitHeading
                  as="h1"
                  immediate
                  delay={0.25}
                  text={bride.firstName[lang]}
                  className={`leading-[0.9] tracking-[-0.02em] text-[#1B1410] ${
                    lang === "bn"
                      ? "font-bn text-5xl sm:text-7xl xl:text-[5.25rem] font-semibold"
                      : "font-editorial text-6xl sm:text-8xl xl:text-[6.4rem] font-light"
                  }`}
                />
                <div className="my-1 sm:my-2 flex items-center justify-center lg:justify-start gap-4">
                  <span className="h-px w-10 sm:w-16 bg-[var(--color-gold)]" />
                  <span className="font-editorial italic text-3xl sm:text-5xl text-[var(--color-sindoor)]">
                    &amp;
                  </span>
                  <span className="h-px w-10 sm:w-16 bg-[var(--color-gold)]" />
                </div>
                <SplitHeading
                  as="p"
                  immediate
                  delay={0.45}
                  text={groom.firstName[lang]}
                  className={`leading-[0.92] tracking-[-0.02em] text-[#1B1410] ${
                    lang === "bn"
                      ? "font-bn text-5xl sm:text-7xl xl:text-[5.25rem] font-semibold"
                      : "font-editorial text-6xl sm:text-8xl xl:text-[6.4rem] font-light"
                  }`}
                />
              </div>
            )}

            {/* Dual-Script Accent Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className="mt-5 font-bn text-lg sm:text-xl text-[#5C4F45]"
            >
              {lang === "en"
                ? `${bride.firstName.bn} ও ${groom.firstName.bn}-এর শুভ বিবাহ`
                : `${bride.firstName.en} & ${groom.firstName.en} · Shubho Bibaho`}
            </motion.p>

            {/* Sacred Shloka Callout */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-7 border-l-2 border-[var(--color-sindoor)] pl-4 sm:pl-5 text-left max-w-md"
            >
              <p className="font-bn text-base sm:text-lg text-[#1B1410] leading-relaxed">
                “{config.hero.shloka}”
              </p>
              <p className="mt-1.5 font-editorial italic text-base sm:text-lg text-[#5C4F45]">
                {config.hero.shlokaTranslation[lang]}
              </p>
            </motion.blockquote>

            {/* Date Pill + CTA Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.9, delay: 0.95 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#shubho-lagna"
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-sindoor)] text-[#FAF5EC] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] hover:bg-[var(--color-sindoor-deep)] transition-colors shadow-[0_10px_28px_rgba(158,27,36,0.24)]"
              >
                <span>{lang === "bn" ? "শুভদিন দেখুন" : "Reveal Auspicious Date"}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href="#rsvp"
                className="inline-flex items-center gap-2 rounded-full border border-[#1B1410]/25 bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1B1410] hover:border-[var(--color-sindoor)] hover:text-[var(--color-sindoor)] transition-colors"
              >
                {lang === "bn" ? "উপস্থিতি জানান (RSVP)" : "Confirm RSVP"}
              </a>
            </motion.div>
          </div>

          {/* Right Illustration Column: Bespoke Shubho Drishti Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              hasEntered
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.95 }
            }
            transition={{ duration: 1.15, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2"
          >
            {/* Rotating Alpona Halo Behind the Couple */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <AlponaMandala
                className="w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] animate-slow-spin"
                strokeColor="#C6923A"
                opacity={0.28}
              />
            </div>

            <TiltFrame
              maxTilt={5}
              className="relative w-full max-w-[390px] sm:max-w-[420px] mx-auto"
            >
              <div className="relative rounded-t-[220px] rounded-b-2xl border border-[var(--color-gold)]/45 bg-[#FAF5EC] p-3 sm:p-4 shadow-[0_24px_60px_rgba(27,20,16,0.08)]">
                {/* Delicate corner ornament at bottom */}
                <CornerFiligree
                  className="absolute bottom-2 left-2 w-7 h-7 text-[var(--color-gold)]/65"
                  flipY
                />
                <CornerFiligree
                  className="absolute bottom-2 right-2 w-7 h-7 text-[var(--color-gold)]/65"
                  flipX
                  flipY
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[208px] rounded-b-xl bg-[#FAF5EC]">
                  <Image
                    src={config.couple.heroIllustration}
                    alt={`${bride.fullName.en} and ${groom.fullName.en} — Traditional Bengali Shubho Drishti Portrait`}
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 460px"
                    className={
                      config.couple.heroIllustration.startsWith("/illustrations/")
                        ? "object-contain illustration-blend scale-[1.01]"
                        : "object-cover"
                    }
                  />
                </div>

                {/* Editorial Plate Caption */}
                <div className="mt-3 flex items-center justify-between px-3 pb-1 text-[10px] uppercase tracking-[0.22em] text-[#5C4F45]">
                  <span>Plate I · Shubho Drishti</span>
                  <span className="font-bn text-xs tracking-normal text-[var(--color-sindoor)]">
                    {config.couple.hashtag}
                  </span>
                </div>
              </div>
            </TiltFrame>
          </motion.div>
        </div>
      </div>

      {/* Bottom Kinetic Editorial Marquee Ribbon */}
      <EditorialMarquee
        items={[
          "শুভ বিবাহ",
          "SHUBHO DRISHTI",
          "সাত পাক ও মালাবদল",
          config.weddingDate.displayDate.en.toUpperCase(),
          "গায়ে হলুদ ও আশীর্বাদ",
          "SOVABAZAR RAJBARI · KOLKATA",
          "বৌভাত ও প্রীতিভোজ",
          config.couple.hashtag,
        ]}
      />
    </section>
  );
}
