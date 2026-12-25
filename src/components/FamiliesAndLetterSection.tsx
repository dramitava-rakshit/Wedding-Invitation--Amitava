"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { MailOpen, Sparkles } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { GanthchhoraKnot } from "./AlponaArt";
import { SplitHeading } from "./EditorialMotion";

function HeritageArchCard({
  roleLabel,
  fullName,
  photoUrl,
  fatherLabel,
  fatherName,
  motherLabel,
  motherName,
  addressLabel,
  addressText,
  lang,
}: {
  roleLabel: string;
  fullName: string;
  photoUrl: string;
  fatherLabel: string;
  fatherName: string;
  motherLabel: string;
  motherName: string;
  addressLabel: string;
  addressText: string;
  lang: "en" | "bn";
}) {
  const isIllustration = photoUrl.startsWith("/illustrations/");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[380px] mx-auto rounded-t-[230px] rounded-b-[26px] border-2 border-[#E3BE6E] bg-[#580912] p-1.5 shadow-[0_24px_64px_rgba(24,2,5,0.48)]"
    >
      {/* Inner Warm Ivory Arch Sheet */}
      <div className="rounded-t-[222px] rounded-b-[20px] bg-[#FAF5EC] p-3 sm:p-4">
        {/* Delicate Dashed Heritage Inner Border */}
        <div className="rounded-t-[210px] rounded-b-[14px] border border-dashed border-[#C6923A]/60 p-2.5 sm:p-3 flex flex-col items-center text-center">
          {/* Upper Arched Portrait Frame */}
          <div className="relative w-full aspect-[4/4.5] overflow-hidden rounded-t-[196px] rounded-b-lg border border-[#C6923A]/70 bg-[#FAF6EE]">
            <Image
              src={photoUrl}
              alt={fullName}
              fill
              sizes="(max-width: 768px) 84vw, 340px"
              className={
                isIllustration
                  ? "object-contain object-bottom illustration-blend"
                  : "object-cover object-top"
              }
            />
          </div>

          {/* Crimson Ribbon Role Badge (পাত্র / পাত্রী) */}
          <div className="mt-4 inline-flex items-center justify-center">
            <span
              className={`px-5 py-1 text-xs font-semibold tracking-wider text-[#FFF8EA] bg-[var(--color-sindoor)] shadow-sm ${
                lang === "bn" ? "font-bn text-sm tracking-normal" : "uppercase tracking-[0.2em]"
              }`}
              style={{
                clipPath:
                  "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
              }}
            >
              {roleLabel}
            </span>
          </div>

          {/* Full Name in Sindoor Crimson */}
          <h3
            className={`mt-3 text-2xl sm:text-[1.7rem] text-[var(--color-sindoor)] leading-snug ${
              lang === "bn"
                ? "font-bn font-bold"
                : "font-editorial font-semibold"
            }`}
          >
            {fullName}
          </h3>

          {/* Structured Heritage Family Details (Father / Mother / Address) */}
          <dl
            className={`mt-3.5 pb-2 space-y-1.5 text-sm text-[#4A3C34] ${
              lang === "bn" ? "font-bn" : "font-ui text-[13px]"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-center gap-1">
              <dt className="text-[#8B6B4A] font-medium">{fatherLabel}:</dt>
              <dd className="text-[#2B201B] font-medium">{fatherName}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-center gap-1">
              <dt className="text-[#8B6B4A] font-medium">{motherLabel}:</dt>
              <dd className="text-[#2B201B] font-medium">{motherName}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-center gap-1">
              <dt className="text-[#8B6B4A] font-medium">{addressLabel}:</dt>
              <dd className="text-[#4A3C34]">{addressText}</dd>
            </div>
          </dl>
        </div>
      </div>
    </motion.article>
  );
}

export function FamiliesAndLetterSection() {
  const { config, lang } = useWedding();
  const [letterOpen, setLetterOpen] = useState(false);

  const { bride, groom } = config.couple;

  return (
    <section id="families" className="relative overflow-hidden">
      {/* PART A — Deep Royal Maroon "পাত্র ও পাত্রী" (Groom & Bride) Arched Portrait Showcase */}
      <div
        className="relative py-20 sm:py-28 px-5 sm:px-10 text-[#FAF5EC]"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, #73101B 0%, #560912 58%, #3B050B 100%)",
        }}
      >
        {/* Subtle Jamdani Micro-Dot Fabric Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(240, 211, 149, 0.75) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <p
              className={`text-xs sm:text-sm tracking-[0.22em] text-[#FAF5EC]/85 ${
                lang === "bn" ? "font-bn tracking-normal text-base" : "uppercase"
              }`}
            >
              {lang === "bn" ? "দুই পরিবারের মিলন" : "Union of Two Families"}
            </p>
            <SplitHeading
              as="h2"
              text={lang === "bn" ? "পাত্র ও পাত্রী" : "Groom & Bride"}
              className={`mt-2 text-4xl sm:text-6xl text-[#F0CE84] ${
                lang === "bn"
                  ? "font-bn font-bold"
                  : "font-editorial font-medium"
              }`}
            />
          </div>

          {/* Groom & Bride Arched Portrait Cards Joined by Ganthchhora */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 items-center">
            {/* Left Arch Card: Groom (পাত্র) */}
            <div className="w-full flex justify-center">
              <HeritageArchCard
                roleLabel={lang === "bn" ? "পাত্র" : "Groom"}
                fullName={groom.fullName[lang]}
                photoUrl={groom.photoUrl}
                fatherLabel={lang === "bn" ? "পিতা" : "Father"}
                fatherName={groom.father[lang]}
                motherLabel={lang === "bn" ? "মাতা" : "Mother"}
                motherName={groom.mother[lang]}
                addressLabel={lang === "bn" ? "ঠিকানা" : "Address"}
                addressText={groom.address[lang]}
                lang={lang}
              />
            </div>

            {/* Center Ganthchhora Sacred Marriage Knot */}
            <div className="flex flex-col items-center justify-center text-center px-2 py-2 shrink-0">
              <GanthchhoraKnot className="w-24 h-16 shrink-0" />
              <span className="mt-2 font-bn text-sm sm:text-base text-[#F0CE84] tracking-wide whitespace-nowrap">
                গাঁটছড়া
              </span>
              {lang === "en" && (
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#FAF5EC]/65 mt-0.5 whitespace-nowrap text-center">
                  Sacred Knot
                </span>
              )}
            </div>

            {/* Right Arch Card: Bride (পাত্রী) */}
            <div className="w-full flex justify-center">
              <HeritageArchCard
                roleLabel={lang === "bn" ? "পাত্রী" : "Bride"}
                fullName={bride.fullName[lang]}
                photoUrl={bride.photoUrl}
                fatherLabel={lang === "bn" ? "পিতা" : "Father"}
                fatherName={bride.father[lang]}
                motherLabel={lang === "bn" ? "মাতা" : "Mother"}
                motherName={bride.mother[lang]}
                addressLabel={lang === "bn" ? "ঠিকানা" : "Address"}
                addressText={bride.address[lang]}
                lang={lang}
              />
            </div>
          </div>
        </div>
      </div>

      {/* PART B — Interactive Wax-Sealed Keepsake Nimontron Potro (Openable Letter) */}
      <div className="py-16 sm:py-20 px-5 sm:px-10 bg-[#F3EADC]/80 border-b border-[var(--color-hairline)]">
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-2xl border border-[var(--color-gold)]/50 bg-[#FAF5EC] shadow-[0_24px_64px_rgba(27,20,16,0.08)] overflow-hidden">
            {/* Decorative Red-Gold Banarasi Top Border Strip */}
            <div
              className="h-2 w-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg, var(--color-sindoor) 0px, var(--color-sindoor) 18px, var(--color-gold) 18px, var(--color-gold) 22px)",
              }}
            />

            <div className="p-7 sm:p-11 text-center">
              <p className="font-bn text-sm text-[var(--color-sindoor)]">
                সাদর নিমন্ত্রণ পত্র
              </p>
              <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#1B1410]">
                {lang === "bn"
                  ? "আপনার জন্য আমাদের হৃদয়ের চিঠি"
                  : "A Formal Keepsake Letter For You"}
              </h3>

              <AnimatePresence mode="wait">
                {!letterOpen ? (
                  <motion.div
                    key="closed-envelope"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="mt-7 flex flex-col items-center"
                  >
                    <div className="relative w-full max-w-md rounded-xl border border-[var(--color-hairline)] bg-gradient-to-b from-[#F5ECDD] to-[#EFE2CC] px-6 py-10 shadow-inner">
                      <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 border-b border-[var(--color-gold)]/35 opacity-60"
                        style={{
                          clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                          background: "rgba(198,146,58,0.12)",
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => setLetterOpen(true)}
                        className="group relative mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-[#B52329] to-[#6E1018] border-2 border-[#E3C17C] text-[#FAF5EC] flex flex-col items-center justify-center shadow-[0_10px_28px_rgba(158,27,36,0.38)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                        aria-label="Open invitation letter"
                      >
                        <MailOpen className="w-6 h-6 text-[#F5E0B4] group-hover:scale-110 transition-transform" />
                      </button>

                      <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#5C4F45]">
                        {lang === "bn"
                          ? "চিঠি খুলতে মোহরে স্পর্শ করুন"
                          : "Tap the Crimson Seal to Unfold"}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened-letter"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 text-left max-w-2xl mx-auto overflow-hidden"
                  >
                    <div className="rounded-xl border border-[var(--color-gold)]/35 bg-[#FDFBF7] p-6 sm:p-9 space-y-4 shadow-inner">
                      <p
                        className={`text-lg text-[var(--color-sindoor)] ${
                          lang === "bn"
                            ? "font-bn font-semibold"
                            : "font-editorial italic text-xl"
                        }`}
                      >
                        {config.invitationLetter.salutation[lang]}
                      </p>

                      {config.invitationLetter.bodyParagraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className={`text-sm sm:text-base text-[#3D332B] leading-relaxed ${
                            lang === "bn" ? "font-bn" : ""
                          }`}
                        >
                          {para[lang]}
                        </p>
                      ))}

                      <p
                        className={`pt-2 text-sm sm:text-base text-[#1B1410] font-medium ${
                          lang === "bn"
                            ? "font-bn"
                            : "font-editorial italic text-lg"
                        }`}
                      >
                        {config.invitationLetter.closingLine[lang]}
                      </p>

                      <div className="pt-4 border-t border-[var(--color-hairline)] flex flex-wrap items-center justify-between gap-3">
                        <p
                          className={`text-sm text-[var(--color-sindoor)] ${
                            lang === "bn"
                              ? "font-bn font-medium"
                              : "font-editorial text-lg"
                          }`}
                        >
                          — {config.invitationLetter.signedBy[lang]}
                        </p>
                        <button
                          type="button"
                          onClick={() => setLetterOpen(false)}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#5C4F45] hover:text-[var(--color-sindoor)] cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[var(--color-gold)]" />
                          <span>{lang === "bn" ? "ভাঁজ করুন" : "Fold Letter"}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
