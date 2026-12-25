"use client";

import React from "react";
import {
  Compass,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  TrainFront,
} from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { SplitHeading } from "./EditorialMotion";

export function VenueMapSection() {
  const { config, lang } = useWedding();

  const bibahoEvent = config.ceremonies.find((c) => c.id === "shubho-bibaho");
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `You're invited to ${config.couple.groom.firstName.en} & ${config.couple.bride.firstName.en}'s Bengali Wedding on ${config.weddingDate.displayDate.en}` +
      (bibahoEvent ? ` (${bibahoEvent.venueName.en}, Krishnagar)` : "") +
      `. Directions to ${config.venue.name.en}, ${config.venue.addressLine1}: ${config.venue.googleMapsUrl}`
  )}`;

  return (
    <section
      id="venue"
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#FAF5EC]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
            <span className="font-bn text-sm tracking-normal">অধ্যায় ০৫</span>
            <span>·</span>
            <span>Chapter V · Reaching The Venue</span>
          </span>
          <SplitHeading
            as="h2"
            text={config.venue.heading[lang]}
            className={`mt-3 text-4xl sm:text-6xl text-[#1B1410] ${
              lang === "bn"
                ? "font-bn font-semibold"
                : "font-editorial font-light"
            }`}
          />
        </div>

        {/* Real Interactive Google Map + Venue Guide Card */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Original Embedded Google Map */}
          <div className="lg:col-span-7 relative rounded-2xl border border-[var(--color-gold)]/55 bg-[#F6EFE2] p-4 sm:p-5 shadow-[0_20px_54px_rgba(27,20,16,0.07)] overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#5C4F45] mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[var(--color-sindoor)]" />
                <span>Google Maps · Live Venue Location</span>
              </span>
              <a
                href={config.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-sindoor)] hover:underline"
              >
                <span>{lang === "bn" ? "বড় ম্যাপ" : "Full Map"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative w-full min-h-[320px] sm:min-h-[390px] flex-1 rounded-xl bg-[#EFE6D6] border border-[var(--color-hairline)] overflow-hidden">
              <iframe
                title={`Google Map location for ${config.venue.name.en}`}
                src={config.venue.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[320px] sm:min-h-[390px] border-0"
              />
            </div>

            <p className="mt-3 text-xs text-[#6B5B4E] flex items-center gap-2">
              <TrainFront className="w-3.5 h-3.5 text-[var(--color-sindoor)] shrink-0" />
              <span className={lang === "bn" ? "font-bn text-sm" : ""}>
                {config.venue.landmark[lang]}
              </span>
            </p>
          </div>

          {/* Right Venue Address & Direct Action Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--color-hairline)] bg-[#F3EADC]/75 p-7 sm:p-9 flex flex-col justify-between shadow-[0_14px_40px_rgba(27,20,16,0.05)]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sindoor)]/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--color-sindoor)] font-semibold">
                <MapPin className="w-3 h-3" />
                <span>
                  {lang === "bn" ? "মূল আমন্ত্রণ প্রাঙ্গণ" : "Primary Venue"}
                </span>
              </span>

              <h3
                className={`mt-4 text-3xl text-[#1B1410] leading-snug ${
                  lang === "bn"
                    ? "font-bn font-semibold"
                    : "font-editorial font-medium"
                }`}
              >
                {config.venue.name[lang]}
              </h3>

              <p className="mt-3 text-sm text-[#4A3E35] leading-relaxed">
                {config.venue.addressLine1}
                <br />
                {config.venue.addressLine2}
              </p>

              <p className="mt-2 text-xs text-[#6B5B4E]">
                {lang === "bn" ? "যোগাযোগ:" : "Host Desk:"}{" "}
                <span className="font-medium text-[#1B1410]">
                  {config.venue.phoneDisplay}
                </span>
              </p>

              <div className="my-6 editorial-rule" />

              {/* Travel & Hospitality Notes */}
              <div className="space-y-4">
                {config.venue.hospitalityTips.map((tip) => (
                  <div key={tip.title.en}>
                    <h4
                      className={`text-xs uppercase tracking-[0.16em] text-[var(--color-sindoor)] font-semibold ${
                        lang === "bn" ? "font-bn tracking-normal text-sm" : ""
                      }`}
                    >
                      {tip.title[lang]}
                    </h4>
                    <p
                      className={`mt-1 text-xs sm:text-sm text-[#5C4F45] leading-relaxed ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {tip.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-2.5">
              <a
                href={config.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-sindoor)] text-[#FAF5EC] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] hover:bg-[var(--color-sindoor-deep)] transition-colors shadow-md"
              >
                <span>
                  {lang === "bn"
                    ? "গুগল ম্যাপে পথ দেখুন"
                    : "Open Original Google Maps"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={config.venue.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1B1410]/20 bg-[#FAF5EC] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1B1410] hover:border-[var(--color-sindoor)] hover:text-[var(--color-sindoor)] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "ফোন করুন" : "Call Host"}</span>
                </a>
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-emerald)]/35 bg-[var(--color-emerald)]/10 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-emerald)] hover:bg-[var(--color-emerald)] hover:text-[#FAF5EC] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "শেয়ার করুন" : "Share Invite"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
