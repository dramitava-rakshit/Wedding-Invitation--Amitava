"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Disc3, Menu, Pause, Play, X } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";

const NAV_LINKS = [
  { href: "#story", en: "Story", bn: "গল্প" },
  { href: "#families", en: "Families", bn: "পরিবার" },
  { href: "#rituals", en: "Rituals", bn: "অনুষ্ঠান" },
  { href: "#gallery", en: "Gallery", bn: "অ্যালবাম" },
  { href: "#venue", en: "Venue", bn: "স্থান" },
  { href: "#rsvp", en: "RSVP", bn: "উপস্থিতি" },
];

export function EditorialNavbar() {
  const { config, lang, toggleLang, hasEntered } = useWedding();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  if (!hasEntered) return null;

  return (
    <header className="fixed top-3 left-0 right-0 z-40 transition-all duration-500 px-3 sm:px-6">
      <nav
        aria-label="Wedding sections navigation"
        className={`mx-auto max-w-6xl rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF5EC]/88 backdrop-blur-md border border-[var(--color-hairline)] shadow-[0_10px_34px_rgba(27,20,16,0.08)]"
            : "bg-[#FAF5EC]/55 backdrop-blur-sm border border-transparent"
        }`}
      >
        {/* Couple Monogram */}
        <a
          href="#hero"
          className="flex items-center gap-2 group shrink-0"
          aria-label="Back to top"
        >
          <span className="relative w-9 h-9 rounded-full border border-[var(--color-gold)]/75 bg-[#FAF5EC] overflow-hidden shadow-sm group-hover:scale-105 transition-transform shrink-0 flex items-center justify-center">
            <Image
              src="/photos/anastomosis-logo.png"
              alt="অ & M Anastomosis Logo"
              fill
              sizes="36px"
              className="object-contain scale-[1.04] illustration-blend"
            />
          </span>
          <span
            className={`hidden sm:inline-block whitespace-nowrap text-lg tracking-wide text-[#1B1410] ${
              lang === "bn" ? "font-bn font-medium tracking-normal" : "font-editorial"
            }`}
          >
            {config.couple.bride.firstName[lang]}{" "}
            <span className="italic text-[var(--color-sindoor)]">&amp;</span>{" "}
            {config.couple.groom.firstName[lang]}
          </span>
        </a>

        {/* Chapter Links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.18em] text-[#5C4F45] hover:text-[var(--color-sindoor)] transition-colors ${
                lang === "bn" ? "font-bn tracking-normal text-sm" : "font-ui"
              }`}
            >
              {item[lang]}
            </a>
          ))}
        </div>

        {/* Right Controls: Bilingual EN / বাংলা Switch + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center rounded-full border border-[var(--color-hairline)] bg-[#F3EADC]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-[#1B1410] hover:border-[var(--color-gold)] transition-colors cursor-pointer shrink-0"
            aria-label="Toggle between English and Bengali"
          >
            <span
              className={
                lang === "en"
                  ? "text-[var(--color-sindoor)] font-semibold"
                  : "opacity-55"
              }
            >
              EN
            </span>
            <span className="mx-1.5 opacity-30">/</span>
            <span
              className={`font-bn ${
                lang === "bn"
                  ? "text-[var(--color-sindoor)] font-semibold"
                  : "opacity-55"
              }`}
            >
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--color-hairline)] bg-[#F3EADC]/90 text-[#1B1410] hover:border-[var(--color-gold)] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden mx-auto max-w-6xl mt-2 rounded-2xl border border-[var(--color-hairline)] bg-[#FAF5EC]/95 backdrop-blur-md shadow-[0_14px_38px_rgba(27,20,16,0.12)] px-4 py-3">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-center text-[#3D332B] hover:bg-[#F3EADC] hover:text-[var(--color-sindoor)] transition-colors ${
                  lang === "bn"
                    ? "font-bn text-sm"
                    : "font-ui text-xs uppercase tracking-[0.16em]"
                }`}
              >
                {item[lang]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Floating Looping Background Music Play / Pause Pill
 * Plays continuously in a seamless loop unless paused by the guest.
 */
export function FloatingMusicPlayer() {
  const { config, lang, hasEntered, isPlaying, toggleMusic } = useWedding();

  if (!hasEntered || !config.music.enabled || !config.music.src) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        aria-pressed={isPlaying}
        className="group flex items-center gap-2.5 rounded-full bg-[#3E060D]/95 text-[#FAF5EC] border border-[#E3C17C]/60 px-2.5 pr-4 py-2 shadow-[0_14px_38px_rgba(45,4,9,0.38)] backdrop-blur-md hover:bg-[#5C0A14] transition-all duration-300 cursor-pointer"
      >
        {/* Spinning Crimson-Gold Disc with Play/Pause Icon */}
        <span className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#B52329] to-[#5B0811] border border-[#E8C984]/80 flex items-center justify-center shrink-0">
          <Disc3
            className={`w-5 h-5 text-[#F0D395]/90 ${
              isPlaying ? "animate-vinyl-spin" : ""
            }`}
          />
          <span className="absolute inset-0 rounded-full flex items-center justify-center bg-[#3E060D]/45">
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#FFF7E6]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#FFF7E6] ml-0.5" />
            )}
          </span>
        </span>

        {/* Live Animated Equalizer */}
        <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
          <span
            className={`w-[2.5px] rounded-full bg-[#F0D395] origin-bottom ${
              isPlaying ? "h-full animate-eq-1" : "h-1.5 opacity-45"
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#F0D395] origin-bottom ${
              isPlaying ? "h-full animate-eq-2" : "h-2.5 opacity-45"
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#F0D395] origin-bottom ${
              isPlaying ? "h-full animate-eq-3" : "h-1.5 opacity-45"
            }`}
          />
        </span>

        {/* Clear Play / Pause Status Label */}
        <span className="flex flex-col text-left leading-tight">
          <span
            className={`text-[11px] font-medium text-[#FAF5EC] ${
              lang === "bn" ? "font-bn text-xs" : ""
            }`}
          >
            {isPlaying
              ? lang === "bn"
                ? "গান বিরতি"
                : "Pause Music"
              : lang === "bn"
              ? "গান চালু করুন"
              : "Play Music"}
          </span>
          <span className="text-[9px] uppercase tracking-[0.16em] text-[#F0D395]/85">
            {isPlaying ? "Playing · Loop" : "Paused"}
          </span>
        </span>
      </button>
    </div>
  );
}
