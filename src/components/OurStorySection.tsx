"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { AlponaDivider, CornerFiligree } from "./AlponaArt";
import { SplitHeading } from "./EditorialMotion";

gsap.registerPlugin(ScrollTrigger);

export function OurStorySection() {
  const { config, lang } = useWedding();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-chapter-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#FAF5EC]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Eyebrow & Monumental Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-hairline)] pb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
              <span className="font-bn text-sm tracking-normal">অধ্যায় ০১</span>
              <span>·</span>
              <span>Chapter I · The Chronicle</span>
            </span>
            <SplitHeading
              as="h2"
              text={config.story.heading[lang]}
              className={`mt-3 text-4xl sm:text-6xl text-[#1B1410] ${
                lang === "bn"
                  ? "font-bn font-semibold"
                  : "font-editorial font-light"
              }`}
            />
          </div>
          {config.story.subheading[lang] && (
            <p
              className={`max-w-md text-sm sm:text-base text-[#5C4F45] leading-relaxed ${
                lang === "bn" ? "font-bn" : "font-editorial italic text-lg sm:text-xl"
              }`}
            >
              {config.story.subheading[lang]}
            </p>
          )}
        </div>

        {/* Sticky Illustration + Scroll Story Chapters */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Kolkata Heritage Art Plate */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-2xl border border-[var(--color-hairline)] bg-[#FAF5EC] p-4 sm:p-5 shadow-[0_18px_48px_rgba(27,20,16,0.06)]">
              <CornerFiligree className="absolute top-2.5 left-2.5 w-7 h-7 text-[var(--color-gold)]/70" />
              <CornerFiligree
                className="absolute top-2.5 right-2.5 w-7 h-7 text-[var(--color-gold)]/70"
                flipX
              />
              <CornerFiligree
                className="absolute bottom-2.5 left-2.5 w-7 h-7 text-[var(--color-gold)]/70"
                flipY
              />
              <CornerFiligree
                className="absolute bottom-2.5 right-2.5 w-7 h-7 text-[var(--color-gold)]/70"
                flipX
                flipY
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF5EC]">
                <Image
                  src={config.story.illustration}
                  alt="Our Story Keepsake"
                  fill
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className={
                    config.story.illustration.startsWith("/illustrations/")
                      ? "object-contain illustration-blend"
                      : "object-cover"
                  }
                />
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--color-hairline)] flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#5C4F45]">
                <span className={lang === "bn" ? "font-bn text-xs tracking-normal" : ""}>
                  {config.story.heading[lang]}
                </span>
                <span className="font-bn text-xs tracking-normal text-[var(--color-sindoor)]">
                  ২০১৫ — ২০২৭
                </span>
              </div>
            </div>
          </div>

          {/* 4 Editorial Story Chapters */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10 border-l border-[var(--color-gold)]/45 space-y-12">
            {config.story.chapters.map((chapter) => (
              <article
                key={chapter.id}
                className="story-chapter-card relative group"
              >
                {/* Diamond Alpona Node on Timeline */}
                <span
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rotate-45 border border-[var(--color-sindoor)] bg-[#FAF5EC] flex items-center justify-center group-hover:bg-[var(--color-sindoor)] transition-colors"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 bg-[var(--color-gold)]" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-editorial text-5xl sm:text-6xl font-light text-[var(--color-gold)]/55 leading-none select-none">
                    {lang === "bn" ? chapter.numberBn : chapter.number}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#5C4F45]">
                    {chapter.date[lang] && (
                      <span className={lang === "bn" ? "font-bn text-xs tracking-normal" : ""}>
                        {chapter.date[lang]}
                      </span>
                    )}
                    {chapter.location[lang] && (
                      <span className="inline-flex items-center gap-1 text-[var(--color-sindoor)]">
                        <MapPin className="w-3 h-3" />
                        <span className={lang === "bn" ? "font-bn text-xs tracking-normal" : ""}>
                          {chapter.location[lang]}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                <h3
                  className={`mt-3 text-2xl sm:text-3xl text-[#1B1410] ${
                    lang === "bn"
                      ? "font-bn font-semibold"
                      : "font-editorial font-medium"
                  }`}
                >
                  {chapter.title[lang]}
                </h3>

                <p
                  className={`mt-3 text-sm sm:text-base text-[#463B33] leading-relaxed ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {chapter.excerpt[lang]}
                </p>

                <p
                  className={`mt-3 pl-4 border-l border-[var(--color-gold)]/65 text-[#6D5B4B] ${
                    lang === "bn"
                      ? "font-bn text-sm"
                      : "font-editorial italic text-base sm:text-lg"
                  }`}
                >
                  {chapter.poeticNote[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <AlponaDivider className="mt-16" />
    </section>
  );
}
