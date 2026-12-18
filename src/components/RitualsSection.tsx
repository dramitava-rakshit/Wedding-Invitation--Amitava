"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  CalendarPlus,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Shirt,
} from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { downloadIcsEvent } from "@/lib/weddingUtils";
import { AlponaDivider, CornerFiligree } from "./AlponaArt";
import { SplitHeading, TiltFrame } from "./EditorialMotion";

export function RitualsSection() {
  const { config, lang } = useWedding();
  const [openGuideId, setOpenGuideId] = useState<string | null>("shubho-bibaho");

  return (
    <section
      id="rituals"
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#FAF5EC]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-hairline)] pb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
              <span className="font-bn text-sm tracking-normal">অধ্যায় ০৩</span>
              <span>·</span>
              <span>Chapter III · Bibaho Utsab</span>
            </span>
            <SplitHeading
              as="h2"
              text={
                lang === "bn"
                  ? "বিবাহের চারটি শুভ অনুষ্ঠান"
                  : "The Four Sacred Celebrations"
              }
              className={`mt-3 text-4xl sm:text-6xl text-[#1B1410] ${
                lang === "bn"
                  ? "font-bn font-semibold"
                  : "font-editorial font-light"
              }`}
            />
          </div>
          <p
            className={`max-w-md text-sm sm:text-base text-[#5C4F45] leading-relaxed ${
              lang === "bn"
                ? "font-bn"
                : "font-editorial italic text-lg sm:text-xl"
            }`}
          >
            {lang === "bn"
              ? "আশীর্বাদ থেকে বৌভাত—প্রতিটি মাঙ্গলিক আচারের সময়সূচী, সাজপোশাকের রঙ ও স্থান।"
              : "From dawn turmeric rituals to candlelit Rajbari feasts—explore timings, dress palettes, and the stories behind every Bengali ceremony."}
          </p>
        </div>

        {/* Alternating Illustrated Editorial Plates */}
        <div className="mt-16 space-y-20 sm:space-y-28">
          {config.ceremonies.map((event, idx) => {
            const isEven = idx % 2 === 0;
            const guideOpen = openGuideId === event.id;

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Illustrated Art Plate */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <TiltFrame maxTilt={4.5}>
                    <div className="relative rounded-2xl border border-[var(--color-hairline)] bg-[#FAF5EC] p-4 sm:p-6 shadow-[0_20px_54px_rgba(27,20,16,0.06)]">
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
                          src={event.illustration}
                          alt={`${event.name.en} — Bengali Wedding Keepsake`}
                          fill
                          sizes="(max-width: 1024px) 92vw, 520px"
                          className={
                            event.illustration.startsWith("/illustrations/")
                              ? "object-contain illustration-blend"
                              : "object-cover"
                          }
                        />
                      </div>

                      <div className="mt-3 pt-3 border-t border-[var(--color-hairline)] flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#5C4F45]">
                        <span>Ritual {event.chapterNo}</span>
                        <span className="font-bn text-xs tracking-normal text-[var(--color-sindoor)]">
                          {event.bengaliDate}
                        </span>
                      </div>
                    </div>
                  </TiltFrame>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-4xl sm:text-5xl text-[var(--color-gold)]/70 font-light">
                      {event.chapterNo}.
                    </span>
                    <span className="h-px flex-1 bg-[var(--color-hairline)]" />
                    <span className="font-bn text-sm text-[var(--color-sindoor)]">
                      {event.bengaliDate}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-3xl sm:text-5xl text-[#1B1410] leading-[1.08] ${
                      lang === "bn"
                        ? "font-bn font-semibold"
                        : "font-editorial font-medium"
                    }`}
                  >
                    {event.name[lang]}
                  </h3>

                  <p
                    className={`mt-2 text-base sm:text-lg text-[#5C4F45] ${
                      lang === "bn" ? "font-bn" : "font-editorial italic text-xl"
                    }`}
                  >
                    {event.subtitle[lang]}
                  </p>

                  {/* Timing & Venue Spec Box */}
                  <div className="mt-6 rounded-xl border border-[var(--color-hairline)] bg-[#F3EADC]/60 p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[var(--color-sindoor)] mt-0.5 shrink-0" />
                      <div>
                        <p
                          className={`text-sm font-medium text-[#1B1410] ${
                            lang === "bn" ? "font-bn" : ""
                          }`}
                        >
                          {event.date[lang]}
                        </p>
                        <p
                          className={`text-xs text-[#5C4F45] mt-0.5 ${
                            lang === "bn" ? "font-bn text-sm" : "tracking-wide"
                          }`}
                        >
                          {event.time[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[var(--color-sindoor)] mt-0.5 shrink-0" />
                      <div>
                        <p
                          className={`text-sm font-medium text-[#1B1410] ${
                            lang === "bn" ? "font-bn" : ""
                          }`}
                        >
                          {event.venueName[lang]}
                        </p>
                        <p className="text-xs text-[#5C4F45] mt-0.5">
                          {event.venueAddress}
                        </p>
                      </div>
                    </div>

                    {/* Dress Code + Curated Color Palette Swatches */}
                    <div className="flex items-start gap-3 pt-1 border-t border-[var(--color-hairline)]">
                      <Shirt className="w-4 h-4 text-[var(--color-gold)] mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <p
                          className={`text-xs text-[#463B33] ${
                            lang === "bn" ? "font-bn text-sm" : ""
                          }`}
                        >
                          <span className="uppercase tracking-[0.14em] text-[10px] text-[#7A6A5B] mr-2">
                            {lang === "bn" ? "সাজপোশাক:" : "Attire:"}
                          </span>
                          {event.dressCode[lang]}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          {event.paletteSwatches.map((swatch) => (
                            <span
                              key={swatch.name}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-hairline)] bg-[#FAF5EC] px-2.5 py-0.5 text-[10px] text-[#5C4F45]"
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/15"
                                style={{ backgroundColor: swatch.hex }}
                              />
                              <span>{swatch.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Cultural Ritual Explainer Accordion */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGuideId(guideOpen ? null : event.id)
                      }
                      aria-expanded={guideOpen}
                      className="w-full flex items-center justify-between rounded-xl border border-[var(--color-gold)]/45 bg-[#FAF5EC] px-4 py-3 text-left text-xs uppercase tracking-[0.16em] text-[#1B1410] hover:border-[var(--color-sindoor)] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-[var(--color-sindoor)]" />
                        <span className={lang === "bn" ? "font-bn tracking-normal text-sm" : ""}>
                          {lang === "bn"
                            ? "এই অনুষ্ঠানের তাৎপর্য জানুন"
                            : "Cultural Guide · What Happens in This Ritual?"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--color-gold)] transition-transform duration-300 ${
                          guideOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {guideOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <p
                            className={`px-4 pt-3 pb-1 text-sm text-[#4D4138] leading-relaxed ${
                              lang === "bn" ? "font-bn" : ""
                            }`}
                          >
                            {event.ritualGuide[lang]}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Action Row: Add to Calendar + Google Maps */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        downloadIcsEvent({
                          title: `${config.couple.bride.firstName.en} & ${config.couple.groom.firstName.en} — ${event.name.en}`,
                          description: `${event.subtitle.en}. Attire: ${event.dressCode.en}`,
                          location: `${event.venueName.en}, ${event.venueAddress}`,
                          startIso: event.startIso,
                          endIso: event.endIso,
                          filename: `wedding-${event.id}`,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-[#1B1410]/20 bg-[#FAF5EC] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1B1410] hover:border-[var(--color-sindoor)] hover:text-[var(--color-sindoor)] transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>{lang === "bn" ? "ক্যালেন্ডার (.ics)" : "Add to Calendar"}</span>
                    </button>

                    <a
                      href={event.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sindoor)]/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-sindoor)] hover:bg-[var(--color-sindoor)] hover:text-[#FAF5EC] transition-colors"
                    >
                      <span>{lang === "bn" ? "ম্যাপে দেখুন" : "View Directions"}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AlponaDivider className="mt-20" />
    </section>
  );
}
