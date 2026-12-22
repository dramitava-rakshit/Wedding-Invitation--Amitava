"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Check, Heart, MessageCircle, Send, Sparkles } from "lucide-react";
import { InitialBlessing } from "@/config/wedding.config";
import { useWedding } from "@/context/WeddingContext";
import { SplitHeading } from "./EditorialMotion";

const STORAGE_KEY = "shubho-bibaho-blessings-v1";
const BLESSINGS_EVENT = "shubho-bibaho-blessings-updated";

function subscribeBlessings(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(BLESSINGS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BLESSINGS_EVENT, callback);
  };
}

function getBlessingsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerBlessingsSnapshot(): string {
  return "[]";
}

function formatBlessingDate(raw: string): string {
  if (!raw) return "";
  if (!/^\d{4}-\d{2}-\d{2}T/.test(raw)) return raw;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  const diffMs = Date.now() - date.getTime();
  if (diffMs >= 0 && diffMs < 60_000) return "Just now";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

export function RsvpAndBlessingsSection() {
  const { config, lang } = useWedding();

  const [guestName, setGuestName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "blessing">("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "gaye-holud",
    "shubho-bibaho",
  ]);
  const [dietary, setDietary] = useState("Bengali Traditional Feast (Non-Veg)");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot for bots
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedRemotely, setSavedRemotely] = useState(false);
  const [remoteBlessings, setRemoteBlessings] = useState<InitialBlessing[] | null>(
    null
  );
  const [remoteConfigured, setRemoteConfigured] = useState<boolean | null>(null);
  const [loadingBlessings, setLoadingBlessings] = useState(true);

  useEffect(() => {
    let ignore = false;
    fetch("/api/rsvp", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            ok?: boolean;
            configured?: boolean;
            blessings?: InitialBlessing[];
          } | null
        ) => {
          if (ignore || !data) return;
          setRemoteConfigured(Boolean(data.configured));
          if (data.configured && Array.isArray(data.blessings)) {
            setRemoteBlessings(data.blessings);
          }
        }
      )
      .catch(() => {
        // Keep local fallback quietly if offline
      })
      .finally(() => {
        if (!ignore) setLoadingBlessings(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const storedBlessingsJson = useSyncExternalStore(
    subscribeBlessings,
    getBlessingsSnapshot,
    getServerBlessingsSnapshot
  );

  const blessings = useMemo<InitialBlessing[]>(() => {
    let localParsed: InitialBlessing[] = [];
    try {
      const parsed = JSON.parse(storedBlessingsJson) as InitialBlessing[];
      if (Array.isArray(parsed)) localParsed = parsed;
    } catch {
      localParsed = [];
    }

    // When connected to Google Sheets, show the shared live wall (deduplicated)
    if (remoteConfigured && remoteBlessings !== null) {
      const seen = new Set<string>();
      const merged: InitialBlessing[] = [];
      for (const item of [...remoteBlessings, ...config.rsvp.initialBlessings]) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          merged.push(item);
        }
      }
      return merged;
    }

    // Fallback before Google Sheets is configured
    if (localParsed.length > 0) {
      return [...localParsed, ...config.rsvp.initialBlessings];
    }
    return config.rsvp.initialBlessings;
  }, [
    storedBlessingsJson,
    remoteConfigured,
    remoteBlessings,
    config.rsvp.initialBlessings,
  ]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitting(true);

    const payload = {
      name: guestName.trim(),
      relation: relation.trim() || "Cherished Guest",
      attending,
      guestCount: attending === "yes" ? guestCount : 0,
      events: attending === "yes" ? selectedEvents : [],
      dietary,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    let wasSavedRemotely = false;
    let returnedBlessing: InitialBlessing | null = null;

    // Save to shared Google Sheets backend via Next.js API route
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website }),
      });
      if (res.ok) {
        const result = (await res.json()) as {
          ok?: boolean;
          configured?: boolean;
          savedRemotely?: boolean;
          blessing?: InitialBlessing | null;
        };
        if (typeof result.configured === "boolean") {
          setRemoteConfigured(result.configured);
        }
        wasSavedRemotely = Boolean(result.savedRemotely);
        returnedBlessing = result.blessing ?? null;
      }
    } catch {
      // Proceed gracefully to local fallback & WhatsApp option
    }

    // Update live Ashirbad Wall immediately if guest left a blessing
    if (message.trim()) {
      const newBlessing: InitialBlessing = returnedBlessing ?? {
        id: `user-${Date.now()}`,
        author: guestName.trim(),
        relation: relation.trim() || "Wedding Guest",
        message: message.trim(),
        timestamp: new Date().toISOString(),
      };

      if (wasSavedRemotely) {
        setRemoteBlessings((prev) =>
          prev ? [newBlessing, ...prev.filter((b) => b.id !== newBlessing.id)] : [newBlessing]
        );
      } else {
        try {
          const existingRaw = window.localStorage.getItem(STORAGE_KEY);
          const existing = existingRaw
            ? (JSON.parse(existingRaw) as InitialBlessing[])
            : [];
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([newBlessing, ...existing].slice(0, 12))
          );
          window.dispatchEvent(new Event(BLESSINGS_EVENT));
        } catch {
          // Ignore storage quota issues
        }
      }
    }

    setSavedRemotely(wasSavedRemotely);
    setSubmitting(false);
    setSubmitted(true);
  };

  const selectedEventNames = config.ceremonies
    .filter((c) => selectedEvents.includes(c.id))
    .map((c) => c.name.en)
    .join(", ");

  const rawWaDigits = config.venue.whatsappNumber.replace(/\D/g, "");
  const normalizedWaNumber =
    rawWaDigits.length === 10 ? `91${rawWaDigits}` : rawWaDigits;

  const whatsappRsvpLink = `https://wa.me/${normalizedWaNumber}?text=${encodeURIComponent(
    `Nomoshkar! RSVP for ${config.couple.bride.firstName.en} & ${config.couple.groom.firstName.en}'s Wedding:\n` +
      `Name: ${guestName || "Guest"}\n` +
      `Status: ${attending === "yes" ? `Joyfully Attending (${guestCount} guests)` : "Sending Warm Blessings"}\n` +
      (attending === "yes" ? `Events: ${selectedEventNames || "Shubho Bibaho"}\nDining: ${dietary}\n` : "") +
      (message ? `Blessing: "${message}"` : "")
  )}`;

  return (
    <section
      id="rsvp"
      className="relative py-20 sm:py-28 px-5 sm:px-10 bg-[#F3EADC]/75 border-t border-[var(--color-hairline)]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-sindoor)] font-medium">
            <span className="font-bn text-sm tracking-normal">অধ্যায় ০৬</span>
            <span>·</span>
            <span>Chapter VI · Nimontron Response</span>
          </span>
          <SplitHeading
            as="h2"
            text={config.rsvp.heading[lang]}
            className={`mt-3 text-4xl sm:text-6xl text-[#1B1410] ${
              lang === "bn"
                ? "font-bn font-semibold"
                : "font-editorial font-light"
            }`}
          />
          <p
            className={`mt-4 text-sm sm:text-base text-[#5C4F45] leading-relaxed ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {config.rsvp.subheading[lang]}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Event-Wise RSVP Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--color-gold)]/50 bg-[#FAF5EC] p-6 sm:p-9 shadow-[0_20px_54px_rgba(27,20,16,0.07)]">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-4">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#1B1410]">
                    {lang === "bn" ? "আপনার উপস্থিতি জানান" : "Confirm Your Attendance"}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-sindoor)]">
                    {config.rsvp.deadlineText[lang]}
                  </span>
                </div>

                {/* Attendance Mode Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      attending === "yes"
                        ? "border-[var(--color-sindoor)] bg-[var(--color-sindoor)]/8 text-[#1B1410]"
                        : "border-[var(--color-hairline)] bg-white/50 text-[#5C4F45]"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-sindoor)]">
                      {lang === "bn" ? "আনন্দের সাথে আসব" : "Joyfully Attending"}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C4F45]">
                      {lang === "bn"
                        ? "অনুষ্ঠানে উপস্থিত থাকছি"
                        : "Save me a seat at the wedding feast"}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttending("blessing")}
                    className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      attending === "blessing"
                        ? "border-[var(--color-sindoor)] bg-[var(--color-sindoor)]/8 text-[#1B1410]"
                        : "border-[var(--color-hairline)] bg-white/50 text-[#5C4F45]"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-emerald)]">
                      {lang === "bn" ? "দূর থেকে আশীর্বাদ" : "Sending Blessings"}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C4F45]">
                      {lang === "bn"
                        ? "উপস্থিত থাকতে না পারলেও শুভকামনা"
                        : "Unable to travel, cheering from afar"}
                    </p>
                  </button>
                </div>

                {/* Guest Name & Relation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-1.5"
                    >
                      {lang === "bn" ? "আপনার নাম *" : "Full Name *"}
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "যেমন: শ্রী অভিজিৎ বসু"
                          : "e.g., Abhijit & Piyali Bose"
                      }
                      className="w-full rounded-xl border border-[var(--color-hairline)] bg-white/80 px-4 py-2.5 text-sm text-[#1B1410] placeholder:text-[#9A8B7D] focus:border-[var(--color-sindoor)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-relation"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-1.5"
                    >
                      {lang === "bn" ? "পরিচয় / শহর" : "Relation / City"}
                    </label>
                    <input
                      id="rsvp-relation"
                      type="text"
                      value={relation}
                      onChange={(e) => setRelation(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "যেমন: পাত্রীর বন্ধু · সল্টলেক"
                          : "e.g., Groom's Cousin · Mumbai"
                      }
                      className="w-full rounded-xl border border-[var(--color-hairline)] bg-white/80 px-4 py-2.5 text-sm text-[#1B1410] placeholder:text-[#9A8B7D] focus:border-[var(--color-sindoor)] focus:outline-none"
                    />
                  </div>
                </div>

                {attending === "yes" && (
                  <>
                    {/* Event-Wise Multi-Select */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-2.5">
                        {lang === "bn"
                          ? "কোন কোন অনুষ্ঠানে উপস্থিত থাকবেন?"
                          : "Which Celebrations Will You Join?"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {config.ceremonies.map((ev) => {
                          const active = selectedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                                active
                                  ? "border-[var(--color-sindoor)] bg-[var(--color-sindoor)] text-[#FAF5EC]"
                                  : "border-[var(--color-hairline)] bg-white/70 text-[#463B33] hover:border-[var(--color-gold)]"
                              }`}
                            >
                              {active && <Check className="w-3 h-3" />}
                              <span className={lang === "bn" ? "font-bn" : ""}>
                                {ev.name[lang]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Guest Count + Dining Preference */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="rsvp-guests"
                          className="block text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-1.5"
                        >
                          {lang === "bn" ? "মোট অতিথি সংখ্যা" : "Number of Guests"}
                        </label>
                        <select
                          id="rsvp-guests"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="w-full rounded-xl border border-[var(--color-hairline)] bg-white/80 px-4 py-2.5 text-sm text-[#1B1410] focus:border-[var(--color-sindoor)] focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-diet"
                          className="block text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-1.5"
                        >
                          {lang === "bn" ? "ভোজনের পছন্দ" : "Dining Preference"}
                        </label>
                        <select
                          id="rsvp-diet"
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          className="w-full rounded-xl border border-[var(--color-hairline)] bg-white/80 px-4 py-2.5 text-sm text-[#1B1410] focus:border-[var(--color-sindoor)] focus:outline-none"
                        >
                          <option>Bengali Traditional Feast (Non-Veg)</option>
                          <option>Pure Vegetarian (Niramish)</option>
                          <option>Jain Vegetarian</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {/* Blessing / Note */}
                <div>
                  <label
                    htmlFor="rsvp-blessing"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C4F45] mb-1.5"
                  >
                    {lang === "bn"
                      ? "নবদম্পতির জন্য শুভাশীর্বাদ (আশীর্বাদ ওয়ালে দেখা যাবে)"
                      : "Leave an Ashirbad / Blessing for the Couple"}
                  </label>
                  <textarea
                    id="rsvp-blessing"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "আপনার ভালোবাসা ও আশীর্বাদ লিখুন..."
                        : `Write a warm wish or memory for ${config.couple.bride.firstName.en} & ${config.couple.groom.firstName.en}...`
                    }
                    className="w-full rounded-xl border border-[var(--color-hairline)] bg-white/80 px-4 py-2.5 text-sm text-[#1B1410] placeholder:text-[#9A8B7D] focus:border-[var(--color-sindoor)] focus:outline-none resize-none"
                  />
                </div>

                {/* Hidden anti-spam honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-sindoor)] text-[#FAF5EC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] hover:bg-[var(--color-sindoor-deep)] transition-colors shadow-[0_12px_30px_rgba(158,27,36,0.28)] cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {submitting
                      ? "Recording RSVP..."
                      : lang === "bn"
                      ? "উপস্থিতি ও আশীর্বাদ পাঠান"
                      : "Confirm RSVP & Post Blessing"}
                  </span>
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-[var(--color-emerald)]/12 border border-[var(--color-emerald)]/40 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-[var(--color-emerald)]" />
                </div>
                <p className="font-bn text-lg text-[var(--color-sindoor)]">
                  {lang === "bn"
                    ? `অসংখ্য ধন্যবাদ, ${guestName}!`
                    : `Thank you warmly, ${guestName}!`}
                </p>
                <h3
                  className={`text-3xl sm:text-4xl text-[#1B1410] ${
                    lang === "bn" ? "font-bn font-semibold" : "font-editorial"
                  }`}
                >
                  {lang === "bn"
                    ? "আপনার উপস্থিতি ও আশীর্বাদ গৃহীত হয়েছে"
                    : "Your RSVP & Blessings Are Received"}
                </h3>
                <p
                  className={`text-sm text-[#5C4F45] max-w-md mx-auto leading-relaxed ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {lang === "bn"
                    ? savedRemotely
                      ? "আপনার উপস্থিতি ও আশীর্বাদ সফলভাবে সংরক্ষিত হয়েছে এবং শুভাশীর্বাদ দেওয়ালে সবার জন্য প্রকাশিত হয়েছে! চাইলে হোয়াটসঅ্যাপেও একটি কপি পাঠাতে পারেন।"
                      : "আপনার আশীর্বাদ এই ব্রাউজারে সংরক্ষিত হয়েছে। আমাদের কাছে আপনার RSVP পৌঁছাতে নিচের বোতামে ক্লিক করে হোয়াটসঅ্যাপে একটি কপি অবশ্যই পাঠান!"
                    : savedRemotely
                    ? "Your RSVP and blessing are saved and now visible to everyone on the Ashirbad Wall! You may also send a quick copy to the hosts on WhatsApp."
                    : "Your blessing is saved on this device. Please tap below to send your RSVP directly to the hosts on WhatsApp so we can reserve your seats!"}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappRsvpLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-emerald)] text-[#FAF5EC] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] hover:opacity-90 transition-opacity shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className={lang === "bn" ? "font-bn tracking-normal text-sm" : ""}>
                      {lang === "bn"
                        ? "হোয়াটসঅ্যাপে পাঠান"
                        : "Send Copy via WhatsApp"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setGuestName("");
                      setRelation("");
                      setMessage("");
                      setSavedRemotely(false);
                    }}
                    className="rounded-full border border-[var(--color-hairline)] px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#5C4F45] hover:text-[#1B1410] cursor-pointer"
                  >
                    <span className={lang === "bn" ? "font-bn tracking-normal text-sm" : ""}>
                      {lang === "bn" ? "আরও অতিথি যোগ করুন" : "Add Another Guest"}
                    </span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Live Ashirbad (Blessings) Keepsake Wall */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1B1410] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[var(--color-sindoor)] fill-[var(--color-sindoor)]/20" />
                <span>{lang === "bn" ? "শুভাশীর্বাদ বার্তা" : "Ashirbad Wall"}</span>
              </h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#7A6A5B]">
                {blessings.length} {lang === "bn" ? "টি আশীর্বাদ" : "Notes"}
              </span>
            </div>

            <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
              {loadingBlessings && blessings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--color-hairline)] bg-[#FAF5EC]/70 p-8 text-center">
                  <p className="text-sm text-[#7A6A5B]">
                    {lang === "bn"
                      ? "শুভাশীর্বাদ লোড হচ্ছে..."
                      : "Loading blessings..."}
                  </p>
                </div>
              ) : blessings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--color-hairline)] bg-[#FAF5EC]/70 p-8 text-center">
                  <Heart className="w-6 h-6 mx-auto text-[var(--color-gold)]/70 mb-3" />
                  <p
                    className={`text-sm sm:text-base text-[#6D5B4B] leading-relaxed ${
                      lang === "bn" ? "font-bn" : "font-editorial italic text-lg"
                    }`}
                  >
                    {lang === "bn"
                      ? "এখনো কোনো আশীর্বাদ নেই। প্রথম শুভাশীর্বাদ বার্তাটি আপনিই লিখুন।"
                      : `Be the first to leave a blessing for ${config.couple.bride.firstName.en} & ${config.couple.groom.firstName.en}.`}
                  </p>
                </div>
              ) : (
                blessings.map((item) => {
                  const isBengaliNote = /[\u0980-\u09FF]/.test(item.message);
                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-[var(--color-hairline)] bg-[#FAF5EC] p-5 shadow-sm"
                    >
                      <p
                        className={`text-[#2C231D] leading-relaxed ${
                          isBengaliNote
                            ? "font-bn text-base"
                            : "font-editorial italic text-lg"
                        }`}
                      >
                        “{item.message}”
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-[var(--color-hairline)] flex items-center justify-between gap-2 text-xs">
                        <div>
                          <span className="font-semibold text-[#1B1410]">
                            {item.author}
                          </span>
                          <span className="text-[#7A6A5B] ml-2">
                            · {item.relation}
                          </span>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-[#9A8B7D] whitespace-nowrap">
                          {formatBlessingDate(item.timestamp)}
                        </span>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
