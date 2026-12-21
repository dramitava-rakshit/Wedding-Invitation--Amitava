"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { SplitHeading, TiltFrame } from "./EditorialMotion";

export function GallerySection() {
  const { config, lang } = useWedding();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = config.gallery.items;

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#F3EADC]/60 border-y border-[var(--color-hairline)]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-hairline)] pb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
              <span className="font-bn text-sm tracking-normal">অধ্যায় ০৪</span>
              <span>·</span>
              <span>Chapter IV · Fine-Art Keepsakes</span>
            </span>
            <SplitHeading
              as="h2"
              text={config.gallery.heading[lang]}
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
            {config.gallery.subheading[lang]}
          </p>
        </div>

        {/* Curated Editorial Plates Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (idx % 3) * 0.08 }}
            >
              <TiltFrame maxTilt={4}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group w-full text-left rounded-2xl border border-[var(--color-hairline)] bg-[#FAF5EC] p-3.5 shadow-[0_14px_34px_rgba(27,20,16,0.05)] hover:border-[var(--color-gold)] transition-all cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF5EC]">
                    {item.objectFit === "contain" && (
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        aria-hidden="true"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                        className="object-cover scale-110 blur-xl opacity-45"
                      />
                    )}
                    <Image
                      src={item.src}
                      alt={item.caption.en}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                      style={
                        item.objectPosition
                          ? { objectPosition: item.objectPosition }
                          : undefined
                      }
                      className={`relative z-[1] transition-transform duration-500 group-hover:scale-105 ${
                        item.src.startsWith("/illustrations/")
                          ? "object-contain illustration-blend"
                          : item.objectFit === "contain"
                          ? "object-contain"
                          : "object-cover"
                      }`}
                    />
                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#FAF5EC]/90 border border-[var(--color-hairline)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Expand className="w-3.5 h-3.5 text-[#1B1410]" />
                    </span>
                  </div>

                  <div className="mt-3.5 px-1 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-sindoor)]">
                        {item.moment[lang]}
                      </p>
                      <p
                        className={`mt-1 text-base text-[#1B1410] leading-snug ${
                          lang === "bn" ? "font-bn" : "font-editorial text-lg"
                        }`}
                      >
                        {item.caption[lang]}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-[#7E6E5F] pt-0.5">
                      {item.year}
                    </span>
                  </div>
                </button>
              </TiltFrame>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[90] bg-[#140E0A]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#FAF5EC] border border-[var(--color-gold)]/55 p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1B1410] text-[#FAF5EC] flex items-center justify-center hover:bg-[var(--color-sindoor)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[4/3] w-full rounded-xl bg-[#FAF5EC] overflow-hidden">
                <Image
                  src={activeItem.src}
                  alt={activeItem.caption.en}
                  fill
                  sizes="(max-width: 768px) 95vw, 760px"
                  className={
                    activeItem.src.startsWith("/illustrations/")
                      ? "object-contain illustration-blend"
                      : "object-contain"
                  }
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-hairline)] pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-sindoor)]">
                    {activeItem.moment[lang]} · {activeItem.year}
                  </p>
                  <p
                    className={`mt-1 text-lg sm:text-xl text-[#1B1410] ${
                      lang === "bn" ? "font-bn" : "font-editorial"
                    }`}
                  >
                    {activeItem.caption[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + items.length) % items.length
                      )
                    }
                    aria-label="Previous plate"
                    className="w-9 h-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center hover:border-[var(--color-sindoor)] hover:text-[var(--color-sindoor)] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-[#5C4F45] px-1">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % items.length)
                    }
                    aria-label="Next plate"
                    className="w-9 h-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center hover:border-[var(--color-sindoor)] hover:text-[var(--color-sindoor)] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
