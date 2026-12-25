"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Music, VolumeX, Sparkles } from "lucide-react";
import { useWedding } from "@/context/WeddingContext";
import { AlponaMandala, CircularSealText, CornerFiligree } from "./AlponaArt";

export function EntryStoryGate() {
  const { config, lang, hasEntered, enterSite } = useWedding();
  const [isUnmounted, setIsUnmounted] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftCurtainRef = useRef<HTMLDivElement | null>(null);
  const rightCurtainRef = useRef<HTMLDivElement | null>(null);
  const centerContentRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);

  // Subtle choreographed entrance of the Prologue typography & seal
  useEffect(() => {
    const el = centerContentRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gate-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const handleUnseal = (withMusic: boolean) => {
    if (isAnimatingOut) return;
    setIsAnimatingOut(true);

    // Start looping background music immediately on user gesture
    enterSite(withMusic);

    const tl = gsap.timeline({
      onComplete: () => setIsUnmounted(true),
    });

    tl.to(sealRef.current, {
      scale: 1.18,
      rotate: 16,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
    })
      .to(
        centerContentRef.current,
        {
          opacity: 0,
          y: -24,
          duration: 0.5,
          ease: "power2.inOut",
        },
        "-=0.25"
      )
      .to(
        leftCurtainRef.current,
        {
          xPercent: -104,
          duration: 1.25,
          ease: "power4.inOut",
        },
        "-=0.12"
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 104,
          duration: 1.25,
          ease: "power4.inOut",
        },
        "<"
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.25,
        },
        "-=0.2"
      );
  };

  if (isUnmounted || (hasEntered && !isAnimatingOut)) return null;

  const brideName = config.couple.bride.firstName[lang];
  const groomName = config.couple.groom.firstName[lang];

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Bengali Wedding Invitation Cover"
    >
      {/* Left Heritage Banarasi Crimson Silk Curtain */}
      <div
        ref={leftCurtainRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#E3C17C]/45 shadow-[inset_-40px_0_95px_rgba(36,2,6,0.58)]"
        style={{
          background:
            "radial-gradient(circle at 100% 50%, #861322 0%, #610B16 48%, #3F050C 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(232,201,132,0.85) 23px, transparent 24px)",
          }}
        />
        <div className="absolute top-6 left-6 text-[#E8C984]/75">
          <CornerFiligree className="w-10 h-10 sm:w-14 sm:h-14" />
        </div>
        <div className="absolute bottom-6 left-6 text-[#E8C984]/75">
          <CornerFiligree className="w-10 h-10 sm:w-14 sm:h-14" flipY />
        </div>
      </div>

      {/* Right Heritage Banarasi Crimson Silk Curtain */}
      <div
        ref={rightCurtainRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#E3C17C]/45 shadow-[inset_40px_0_95px_rgba(36,2,6,0.58)]"
        style={{
          background:
            "radial-gradient(circle at 0% 50%, #861322 0%, #610B16 48%, #3F050C 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(232,201,132,0.85) 23px, transparent 24px)",
          }}
        />
        <div className="absolute top-6 right-6 text-[#E8C984]/75">
          <CornerFiligree className="w-10 h-10 sm:w-14 sm:h-14" flipX />
        </div>
        <div className="absolute bottom-6 right-6 text-[#E8C984]/75">
          <CornerFiligree className="w-10 h-10 sm:w-14 sm:h-14" flipX flipY />
        </div>
      </div>

      {/* Ambient Rotating Gold Alpona Backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <AlponaMandala
          className="w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] animate-slow-spin"
          strokeColor="#F0D395"
          opacity={0.14}
        />
      </div>

      {/* Central Story Prologue & Interactive Gold-Rimmed Wax Seal */}
      <div
        ref={centerContentRef}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl"
      >
        {/* Sacred Bengali Mantra */}
        <p className="gate-stagger font-bn text-[#F3D79B] text-sm sm:text-base tracking-wide mb-2">
          {config.prologue.mantra}
        </p>
        <span className="gate-stagger text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#FAF5EC]/70 mb-6">
          {config.prologue.mantraTranslit}
        </span>

        {/* Interactive Circular Seal + Burnished Gold & Ivory Anastomosis Crest */}
        <div className="gate-stagger flex flex-col items-center my-2">
          <div className="relative flex items-center justify-center">
            <CircularSealText
              size={244}
              color="#F0D395"
              text={`SHUBHO BIBAHO • ${config.couple.groom.firstName.en.toUpperCase()} & ${config.couple.bride.firstName.en.toUpperCase()} •`}
              className="w-[216px] h-[216px] sm:w-[248px] sm:h-[248px] opacity-95"
            />

            <button
              ref={sealRef}
              type="button"
              onClick={() => handleUnseal(true)}
              aria-label={config.prologue.enterWithMusicLabel[lang]}
              className="group absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#DFB763] via-[#C39036] to-[#8C5E18] border-2 border-[#FFF1CD]/85 shadow-[0_0_54px_rgba(240,211,149,0.34),inset_0_2px_12px_rgba(255,255,255,0.35)] flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-105 active:scale-95"
            >
              <span className="relative w-[88%] h-[88%] rounded-full overflow-hidden bg-[#FAF5EC] border border-[#F3D79B]/85 shadow-inner flex items-center justify-center">
                <Image
                  src="/photos/anastomosis-logo.png"
                  alt="অ & M — Anastomosis Monogram"
                  fill
                  priority
                  sizes="144px"
                  className="object-contain scale-[1.03] illustration-blend"
                />
              </span>
            </button>
          </div>
          <span
            className={`mt-1.5 text-[#F7E5BC]/85 ${
              lang === "bn"
                ? "font-bn text-xs tracking-normal"
                : "text-[9px] tracking-[0.3em] uppercase"
            }`}
          >
            {lang === "bn" ? "মোহরে স্পর্শ করুন" : "Tap Seal"}
          </span>
        </div>

        {/* Couple Names Title */}
        <h1
          className={`gate-stagger mt-5 text-3xl sm:text-5xl text-[#FAF5EC] leading-tight ${
            lang === "bn" ? "font-bn font-semibold" : "font-editorial font-light"
          }`}
        >
          {groomName}{" "}
          <span className="font-editorial italic text-[#F0D395]">&amp;</span>{" "}
          {brideName}
        </h1>

        {/* Poetic Prologue Story Hook */}
        <p
          className={`gate-stagger mt-3.5 text-[#F0D395] leading-relaxed max-w-2xl whitespace-pre-line ${
            lang === "bn"
              ? "font-bn text-lg sm:text-xl"
              : "font-editorial italic text-xl sm:text-2xl"
          }`}
        >
          “{config.prologue.preludeLines[lang].replace(/\\n/g, "\n")}”
        </p>

        {/* Primary CTA — Enter with Looping Wedding Music */}
        <div className="gate-stagger mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => handleUnseal(true)}
            className="shimmer-hover relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-[#FAF5EC] text-[#1B1410] px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase shadow-[0_12px_36px_rgba(35,2,6,0.45)] hover:bg-[#F3E5CA] transition-colors cursor-pointer"
          >
            <span className="shimmer-streak pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#C6923A]/45 to-transparent -translate-x-full" />
            <Music className="w-4 h-4 text-[var(--color-sindoor)]" />
            <span>{config.prologue.enterWithMusicLabel[lang]}</span>
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-gold)]" />
          </button>

          <button
            type="button"
            onClick={() => handleUnseal(false)}
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#FAF5EC]/65 hover:text-[#FAF5EC]/95 transition-colors cursor-pointer py-1"
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>{config.prologue.enterSilentlyLabel[lang]}</span>
          </button>
        </div>

        {/* Date hairline */}
        <p className="gate-stagger mt-6 text-[10px] tracking-[0.32em] uppercase text-[#F0D395]/80">
          {config.weddingDate.displayDate.en} · {config.weddingDate.bengaliPanjikaDate}
        </p>
      </div>
    </div>
  );
}
