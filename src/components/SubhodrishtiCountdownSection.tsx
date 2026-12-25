"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CalendarPlus, Sparkles } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { downloadIcsEvent, formatPad } from "@/lib/weddingUtils";
import { AlponaMandala } from "./AlponaArt";
import { SplitHeading } from "./EditorialMotion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

/**
 * Hand-crafted Botanical Emerald Paan (Betel) Leaf SVG for Subhodrishti Reveal
 */
function PaanLeafSvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 180 230"
      fill="none"
      className={`w-36 h-48 sm:w-44 sm:h-56 drop-shadow-[0_14px_24px_rgba(22,59,45,0.28)] ${
        flip ? "-scale-x-100" : ""
      }`}
      aria-hidden="true"
    >
      <path
        d="M90 12 C145 48 168 112 152 162 C139 202 106 218 90 202 C74 218 41 202 28 162 C12 112 35 48 90 12 Z"
        fill="url(#paanGrad)"
        stroke="#102C20"
        strokeWidth="2"
      />
      <defs>
        <linearGradient id="paanGrad" x1="30" y1="20" x2="150" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26644A" />
          <stop offset="55%" stopColor="#1B4D38" />
          <stop offset="100%" stopColor="#113425" />
        </linearGradient>
      </defs>
      {/* Delicate gold-green botanical veins */}
      <path d="M90 18 L90 218" stroke="#A7C99B" strokeWidth="1.5" strokeOpacity="0.65" />
      <path d="M90 56 C112 68 128 84 142 102" stroke="#A7C99B" strokeWidth="1" strokeOpacity="0.48" />
      <path d="M90 56 C68 68 52 84 38 102" stroke="#A7C99B" strokeWidth="1" strokeOpacity="0.48" />
      <path d="M90 96 C116 110 132 128 144 150" stroke="#A7C99B" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M90 96 C64 110 48 128 36 150" stroke="#A7C99B" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M90 138 C110 150 124 166 132 184" stroke="#A7C99B" strokeWidth="0.9" strokeOpacity="0.4" />
      <path d="M90 138 C70 150 56 166 48 184" stroke="#A7C99B" strokeWidth="0.9" strokeOpacity="0.4" />
      {/* Tiny decorative gold dots along ridge */}
      <circle cx="90" cy="40" r="2.2" fill="#E2C07D" />
      <circle cx="90" cy="84" r="2" fill="#E2C07D" />
      <circle cx="90" cy="128" r="2" fill="#E2C07D" />
    </svg>
  );
}

export function SubhodrishtiCountdownSection() {
  const { config, lang } = useWedding();
  const [parted, setParted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => ({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  }));

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(config.weddingDate.targetIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [config.weddingDate.targetIso]);

  const handleCalendarDownload = () => {
    const start = new Date(config.weddingDate.targetIso);
    const end = new Date(start.getTime() + 4.5 * 60 * 60 * 1000);
    const bibahoEvent = config.ceremonies.find((c) => c.id === "shubho-bibaho");
    downloadIcsEvent({
      title: config.weddingDate.calendarSummary,
      description: `${config.couple.groom.fullName.en} & ${config.couple.bride.fullName.en} — Bengali Wedding Celebration (${config.weddingDate.bengaliPanjikaDate}).`,
      location: bibahoEvent
        ? `${bibahoEvent.venueName.en}, ${bibahoEvent.venueAddress}`
        : `${config.venue.name.en}, ${config.venue.addressLine1}, ${config.venue.addressLine2}`,
      startIso: start.toISOString(),
      endIso: end.toISOString(),
      filename: "shubho-bibaho-wedding",
    });
  };

  const units = [
    { key: "days", value: timeLeft.days, en: "Days", enShort: "Days", bn: "দিন" },
    { key: "hours", value: timeLeft.hours, en: "Hours", enShort: "Hrs", bn: "ঘণ্টা" },
    { key: "minutes", value: timeLeft.minutes, en: "Minutes", enShort: "Mins", bn: "মিনিট" },
    { key: "seconds", value: timeLeft.seconds, en: "Seconds", enShort: "Secs", bn: "সেকেন্ড" },
  ];

  return (
    <section
      id="shubho-lagna"
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#FAF5EC] overflow-hidden"
    >
      {/* Background Subtle Alpona Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <AlponaMandala
          className="w-[540px] h-[540px] sm:w-[680px] sm:h-[680px]"
          strokeColor="#C6923A"
          opacity={0.14}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
          <span className="font-bn text-sm tracking-normal">শুভদৃষ্টি ও শুভদিন</span>
          <span>·</span>
          <span>Save The Auspicious Date</span>
        </span>

        <SplitHeading
          as="h2"
          text={config.weddingDate.sectionHeading[lang]}
          className={`mt-3 text-4xl sm:text-6xl text-[#1B1410] ${
            lang === "bn"
              ? "font-bn font-semibold"
              : "font-editorial font-light"
          }`}
        />

        {/* Interactive Subhodrishti Paan-Leaf Stage */}
        <div className="mt-10 relative mx-auto max-w-2xl rounded-3xl border border-[var(--color-gold)]/55 bg-gradient-to-b from-[#FFFDF9] to-[#F5ECDD] p-8 sm:p-12 shadow-[0_26px_70px_rgba(27,20,16,0.09)] overflow-hidden">
          {/* Revealed Sacred Date Card Underneath */}
          <motion.div
            animate={{
              filter: parted ? "blur(0px)" : "blur(6px)",
              opacity: parted ? 1 : 0.35,
              scale: parted ? 1 : 0.96,
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-bn text-base sm:text-lg text-[var(--color-sindoor)] font-medium">
              {config.weddingDate.bengaliPanjikaDate}
            </p>
            <p
              className={`mt-2 text-3xl sm:text-5xl text-[#1B1410] ${
                lang === "bn"
                  ? "font-bn font-bold"
                  : "font-editorial font-medium"
              }`}
            >
              {config.weddingDate.displayDate[lang]}
            </p>
            <p
              className={`mt-2 text-xs sm:text-sm uppercase tracking-[0.24em] text-[#5C4F45] ${
                lang === "bn" ? "font-bn tracking-normal text-base" : ""
              }`}
            >
              {config.weddingDate.dayAndMuhurat[lang]}
            </p>

            {/* Live Tabular Countdown */}
            <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto">
              {units.map((u) => (
                <div
                  key={u.key}
                  className="rounded-xl border border-[var(--color-hairline)] bg-[#FAF5EC] py-3.5 px-2 shadow-sm"
                >
                  <div
                    className={`text-2xl sm:text-4xl tabular-nums text-[var(--color-sindoor)] ${
                      lang === "bn" ? "font-bn font-bold" : "font-editorial font-semibold"
                    }`}
                  >
                    {formatPad(u.value, lang)}
                  </div>
                  <div
                    className={`mt-1 text-[9px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.18em] text-[#5C4F45] ${
                      lang === "bn" ? "font-bn tracking-normal text-xs" : ""
                    }`}
                  >
                    {lang === "bn" ? (
                      u.bn
                    ) : (
                      <>
                        <span className="sm:hidden">{u.enShort}</span>
                        <span className="hidden sm:inline">{u.en}</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Add to Calendar CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCalendarDownload}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gate)] text-[#FAF5EC] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[var(--color-sindoor)] transition-colors cursor-pointer shadow-md"
              >
                <CalendarPlus className="w-4 h-4 text-[#DFC083]" />
                <span>
                  {lang === "bn"
                    ? "ক্যালেন্ডারে সংরক্ষণ করুন (.ics)"
                    : "Save to Calendar (.ics)"}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Interactive Twin Paan Leaves Curtain Overlay */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              parted ? "pointer-events-none" : "pointer-events-auto bg-[#FAF5EC]/40 backdrop-blur-[2px]"
            }`}
          >
            <div className="relative flex items-center justify-center w-full h-full">
              {/* Left Paan Leaf */}
              <motion.div
                animate={{
                  x: parted ? -230 : -14,
                  rotate: parted ? -28 : -10,
                  opacity: parted ? 0 : 1,
                }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none"
              >
                <PaanLeafSvg />
              </motion.div>

              {/* Right Paan Leaf */}
              <motion.div
                animate={{
                  x: parted ? 230 : 14,
                  rotate: parted ? 28 : 10,
                  opacity: parted ? 0 : 1,
                }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none -ml-14"
              >
                <PaanLeafSvg flip />
              </motion.div>

              {/* Tap to Part Button */}
              {!parted && (
                <button
                  type="button"
                  onClick={() => setParted(true)}
                  className="absolute z-20 inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] text-[#1B1410] border border-[var(--color-gold)] px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] shadow-[0_14px_34px_rgba(27,20,16,0.28)] hover:bg-[var(--color-sindoor)] hover:text-[#FAF5EC] hover:border-[var(--color-sindoor)] transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className={lang === "bn" ? "font-bn tracking-normal text-sm" : ""}>
                    {lang === "bn"
                      ? "পান পাতা সরান · শুভদৃষ্টি"
                      : "Part the Paan Leaves"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
