"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { WeddingConfig, weddingConfig } from "@/config/wedding.config";

interface WeddingContextValue {
  config: WeddingConfig;
  lang: "en" | "bn";
  setLang: (lang: "en" | "bn") => void;
  toggleLang: () => void;
  hasEntered: boolean;
  enterSite: (withMusic: boolean) => void;
  // Looping background music engine (plays in continuous loop unless paused)
  isPlaying: boolean;
  toggleMusic: () => void;
}

const WeddingContext = createContext<WeddingContextValue | null>(null);

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<"en" | "bn">(
    weddingConfig.templateSettings.defaultLanguage
  );
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);

  // Initialize single persistent looping HTML5 Audio element
  useEffect(() => {
    if (!weddingConfig.music.enabled || !weddingConfig.music.src) return;

    const audio = new Audio(weddingConfig.music.src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;

    // Belt-and-suspenders loop handler in case mobile browsers pause at end
    const handleEnded = () => {
      if (!userPausedRef.current) {
        audio.currentTime = 0;
        void audio.play().catch(() => {});
      }
    };
    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    return () => {
      if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const rampVolume = useCallback(
    (targetVolume: number, durationMs = 1000, pauseAtZero = false) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);

      const steps = 24;
      const stepTime = durationMs / steps;
      const startVolume = audio.volume;
      const delta = (targetVolume - startVolume) / steps;
      let currentStep = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        currentStep += 1;
        const nextVol = Math.max(
          0,
          Math.min(1, startVolume + delta * currentStep)
        );
        audio.volume = nextVol;
        if (currentStep >= steps) {
          if (fadeIntervalRef.current) {
            window.clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
          audio.volume = targetVolume;
          if (pauseAtZero && targetVolume === 0) {
            audio.pause();
          }
        }
      }, stepTime);
    },
    []
  );

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !weddingConfig.music.enabled) return;
    userPausedRef.current = false;
    try {
      audio.loop = true;
      await audio.play();
      setIsPlaying(true);
      rampVolume(weddingConfig.music.defaultVolume, 1200, false);
    } catch {
      setIsPlaying(false);
    }
  }, [rampVolume]);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    userPausedRef.current = true;
    setIsPlaying(false);
    rampVolume(0, 450, true);
  }, [rampVolume]);

  const enterSite = useCallback(
    (withMusic: boolean) => {
      setHasEntered(true);
      if (withMusic) {
        void playMusic();
      }
    },
    [playMusic]
  );

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      void playMusic();
    }
  }, [isPlaying, pauseMusic, playMusic]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "bn" : "en"));
  }, []);

  const value: WeddingContextValue = {
    config: weddingConfig,
    lang,
    setLang,
    toggleLang,
    hasEntered,
    enterSite,
    isPlaying,
    toggleMusic,
  };

  return (
    <WeddingContext.Provider value={value}>{children}</WeddingContext.Provider>
  );
}

export function useWedding() {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error("useWedding must be used inside <WeddingProvider>");
  }
  return ctx;
}
