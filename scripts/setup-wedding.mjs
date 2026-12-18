#!/usr/bin/env node
/**
 * Shubho Bibaho — Complete Interactive Buyer Setup Questionnaire
 * Run: `npm run setup`
 *
 * Lets buyers answer plain-English questions to customize EVERY section:
 * - Groom & Bride names, Father, Mother, Address (EN & বাংলা) + Photos
 * - Amader Golpo (Our Story chapters & photo)
 * - Part the Paan Leaves for Shubho Lagna (Date, Countdown & Panjika)
 * - The Four Sacred Celebrations (Ashirbad, Gaye Holud, Bibaho, Bou Bhaat)
 * - Smritir Pata (Gallery photo URLs)
 * - Bibaho Bhaban & Original Google Maps Link
 * - RSVP & Ashirbad Wall (WhatsApp & Host Phone)
 * - Background Music & Closing Quote
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const SECTIONS = [
  {
    title: "1. GROOM & BRIDE (পাত্র ও পাত্রী — Kone Pokkho & Bor Pokkho)",
    questions: [
      { key: "NEXT_PUBLIC_GROOM_NAME_EN", label: "Groom's First Name (EN)", def: "Anirban" },
      { key: "NEXT_PUBLIC_GROOM_NAME_BN", label: "Groom's First Name (বাংলা)", def: "অনির্বাণ" },
      { key: "NEXT_PUBLIC_GROOM_FULL_NAME_EN", label: "Groom's Full Name (EN)", def: "Anirban Chatterjee" },
      { key: "NEXT_PUBLIC_GROOM_FULL_NAME_BN", label: "Groom's Full Name (বাংলা)", def: "অনির্বাণ চট্টোপাধ্যায়" },
      { key: "NEXT_PUBLIC_GROOM_FATHER_EN", label: "Groom's Father (EN)", def: "Sri Soumitra Chatterjee" },
      { key: "NEXT_PUBLIC_GROOM_FATHER_BN", label: "Groom's Father / পিতা (বাংলা)", def: "শ্রী সৌমিত্র চট্টোপাধ্যায়" },
      { key: "NEXT_PUBLIC_GROOM_MOTHER_EN", label: "Groom's Mother (EN)", def: "Smt. Nandini Chatterjee" },
      { key: "NEXT_PUBLIC_GROOM_MOTHER_BN", label: "Groom's Mother / মাতা (বাংলা)", def: "শ্রীমতী নন্দিনী চট্টোপাধ্যায়" },
      { key: "NEXT_PUBLIC_GROOM_ADDRESS_EN", label: "Groom's Address (EN)", def: "Shyambazar, Kolkata, West Bengal" },
      { key: "NEXT_PUBLIC_GROOM_ADDRESS_BN", label: "Groom's Address / ঠিকানা (বাংলা)", def: "শ্যামবাজার, কলকাতা, পশ্চিমবঙ্গ" },
      { key: "NEXT_PUBLIC_GROOM_PHOTO_URL", label: "Groom's Photo (/photos/groom.jpg or HTTPS URL)", def: "/illustrations/groom-portrait.jpg" },

      { key: "NEXT_PUBLIC_BRIDE_NAME_EN", label: "Bride's First Name (EN)", def: "Rituparna" },
      { key: "NEXT_PUBLIC_BRIDE_NAME_BN", label: "Bride's First Name (বাংলা)", def: "ঋতুপর্ণা" },
      { key: "NEXT_PUBLIC_BRIDE_FULL_NAME_EN", label: "Bride's Full Name (EN)", def: "Rituparna Sen" },
      { key: "NEXT_PUBLIC_BRIDE_FULL_NAME_BN", label: "Bride's Full Name (বাংলা)", def: "ঋতুপর্ণা সেন" },
      { key: "NEXT_PUBLIC_BRIDE_FATHER_EN", label: "Bride's Father (EN)", def: "Sri Debashis Sen" },
      { key: "NEXT_PUBLIC_BRIDE_FATHER_BN", label: "Bride's Father / পিতা (বাংলা)", def: "শ্রী দেবাশিস সেন" },
      { key: "NEXT_PUBLIC_BRIDE_MOTHER_EN", label: "Bride's Mother (EN)", def: "Smt. Subhra Sen" },
      { key: "NEXT_PUBLIC_BRIDE_MOTHER_BN", label: "Bride's Mother / মাতা (বাংলা)", def: "শ্রীমতী শুভ্রা সেন" },
      { key: "NEXT_PUBLIC_BRIDE_ADDRESS_EN", label: "Bride's Address (EN)", def: "Ballygunge, Kolkata, West Bengal" },
      { key: "NEXT_PUBLIC_BRIDE_ADDRESS_BN", label: "Bride's Address / ঠিকানা (বাংলা)", def: "বালিগঞ্জ, কলকাতা, পশ্চিমবঙ্গ" },
      { key: "NEXT_PUBLIC_BRIDE_PHOTO_URL", label: "Bride's Photo (/photos/bride.jpg or HTTPS URL)", def: "/illustrations/bride-portrait.jpg" },

      { key: "NEXT_PUBLIC_HERO_PHOTO_URL", label: "Hero Couple Portrait (/photos/couple-hero.jpg or HTTPS URL)", def: "/illustrations/hero-couple.jpg" },
      { key: "NEXT_PUBLIC_FOOTER_PHOTO_URL", label: "Footer Arched Couple Photo", def: "/illustrations/hero-couple.jpg" },
      { key: "NEXT_PUBLIC_HASHTAG", label: "Wedding Hashtag", def: "#RituWedsAnirban" },
    ],
  },
  {
    title: "2. SHUBHO LAGNA (Part the Paan Leaves Countdown & Panjika)",
    questions: [
      { key: "NEXT_PUBLIC_WEDDING_DATE_ISO", label: "Countdown ISO Date & Time (IST +05:30)", def: "2026-12-12T19:15:00+05:30" },
      { key: "NEXT_PUBLIC_WEDDING_DATE_EN", label: "Wedding Date Display (EN)", def: "Saturday, 12 December 2026" },
      { key: "NEXT_PUBLIC_WEDDING_DATE_BN", label: "Wedding Date Display (বাংলা)", def: "শনিবার, ১২ ডিসেম্বর ২০২৬" },
      { key: "NEXT_PUBLIC_PANJIKA_DATE", label: "Bengali Panjika Date", def: "২৬শে অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ" },
      { key: "NEXT_PUBLIC_MUHURAT_EN", label: "Shubho Lagna Time (EN)", def: "Shubho Lagna · 7:15 PM Onwards" },
    ],
  },
  {
    title: "3. THE FOUR SACRED CELEBRATIONS (Dates, Times & Venues)",
    questions: [
      { key: "NEXT_PUBLIC_EVENT1_DATE_EN", label: "Event 1 (Ashirbad) Date", def: "Thursday, 10 December 2026" },
      { key: "NEXT_PUBLIC_EVENT1_TIME_EN", label: "Event 1 (Ashirbad) Time", def: "11:30 AM — 3:00 PM" },
      { key: "NEXT_PUBLIC_EVENT1_VENUE_EN", label: "Event 1 (Ashirbad) Venue", def: "Bride's Family Residence, Ballygunge" },
      { key: "NEXT_PUBLIC_EVENT2_DATE_EN", label: "Event 2 (Gaye Holud) Date", def: "Saturday, 12 December 2026" },
      { key: "NEXT_PUBLIC_EVENT2_TIME_EN", label: "Event 2 (Gaye Holud) Time", def: "9:00 AM — 12:30 PM" },
      { key: "NEXT_PUBLIC_EVENT3_DATE_EN", label: "Event 3 (Shubho Bibaho) Date", def: "Saturday, 12 December 2026" },
      { key: "NEXT_PUBLIC_EVENT3_TIME_EN", label: "Event 3 (Shubho Bibaho) Time", def: "7:15 PM — Midnight" },
      { key: "NEXT_PUBLIC_EVENT4_DATE_EN", label: "Event 4 (Bou Bhaat) Date", def: "Monday, 14 December 2026" },
      { key: "NEXT_PUBLIC_EVENT4_TIME_EN", label: "Event 4 (Bou Bhaat) Time", def: "7:00 PM — 11:00 PM" },
      { key: "NEXT_PUBLIC_EVENT4_VENUE_EN", label: "Event 4 (Bou Bhaat) Venue", def: "The Heritage Lawns, Belgian Villa" },
    ],
  },
  {
    title: "4. BIBAHO BHABAN, ORIGINAL GOOGLE MAPS & RSVP WHATSAPP",
    questions: [
      { key: "NEXT_PUBLIC_VENUE_NAME_EN", label: "Primary Venue Name (EN)", def: "Sovabazar Rajbari (Thakurdalan Courtyard)" },
      { key: "NEXT_PUBLIC_VENUE_NAME_BN", label: "Primary Venue Name (বাংলা)", def: "শোভাবাজার রাজবাড়ি (ঠাকুরদালান প্রাঙ্গণ)" },
      { key: "NEXT_PUBLIC_VENUE_ADDRESS_1", label: "Venue Address Line 1", def: "36 Raja Nabakrishna Street, Shovabazar" },
      { key: "NEXT_PUBLIC_VENUE_ADDRESS_2", label: "Venue Address Line 2", def: "North Kolkata, West Bengal 700005, India" },
      { key: "NEXT_PUBLIC_GOOGLE_MAPS_URL", label: "Original Google Maps Share Link", def: "https://www.google.com/maps/search/?api=1&query=Sovabazar+Rajbari+Kolkata" },
      { key: "NEXT_PUBLIC_HOST_PHONE", label: "Host Phone Display", def: "+91 98765 4321" },
      { key: "NEXT_PUBLIC_WHATSAPP_NUMBER", label: "WhatsApp RSVP Number (digits with country code e.g. 919830012345)", def: "987654321" },
      { key: "NEXT_PUBLIC_MUSIC_URL", label: "Background Music Path/URL", def: "/audio/wedding-music.mp3" },
    ],
  },
  {
    title: "5. AMADER GOLPO & SMRITIR PATA (Optional Quick Customizations)",
    questions: [
      { key: "NEXT_PUBLIC_STORY_1_TITLE_EN", label: "Story Chapter 1 Title", def: "Two Umbrellas & One Last Edition" },
      { key: "NEXT_PUBLIC_STORY_1_TEXT_EN", label: "Story Chapter 1 Excerpt", def: "Both reached for the exact same weathered copy of Tagore's 'Sanchayita' while taking shelter from a fierce July cloudburst." },
      { key: "NEXT_PUBLIC_GALLERY_1_URL", label: "Gallery Photo 1 Path/URL", def: "/illustrations/hero-couple.jpg" },
      { key: "NEXT_PUBLIC_GALLERY_2_URL", label: "Gallery Photo 2 Path/URL", def: "/illustrations/story-kolkata.svg" },
      { key: "NEXT_PUBLIC_FOOTER_QUOTE_BN", label: "Footer Bengali Closing Quote", def: "দুটি মনের এক বন্ধনে, দুটি পরিবারের এক মিলনে—শুরু হোক ভালোবাসার এক নতুন গল্প।" },
    ],
  },
];

async function main() {
  console.log("\n=================================================================");
  console.log("  SHUBHO BIBAHO — COMPLETE BUYER SETUP QUESTIONNAIRE");
  console.log("  Press ENTER on any question to keep the default value.");
  console.log("=================================================================\n");

  const lines = [
    "# Generated by `npm run setup` — paste into Vercel -> Environment Variables too!",
  ];

  for (const section of SECTIONS) {
    console.log(`\n--- ${section.title} ---`);
    for (const q of section.questions) {
      const promptText = `${q.label} [${q.def}]: `;
      const answer = (await rl.question(promptText)).trim();
      const finalVal = answer.length > 0 ? answer : q.def;
      lines.push(`${q.key}="${finalVal.replace(/"/g, '\\"')}"`);
    }
  }

  rl.close();

  const outPath = path.join(process.cwd(), ".env.local");
  fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");

  console.log("\n=================================================================");
  console.log("  Saved your personalized wedding settings to .env.local!");
  console.log("  1. Drop any local photos into `public/photos/`");
  console.log("  2. Test locally:   npm run dev");
  console.log("  3. Deploy live:    npx vercel --prod");
  console.log("     (Or copy .env.local into Vercel Project Settings -> Environment Variables)");
  console.log("=================================================================\n");
}

main().catch((err) => {
  console.error("Setup cancelled:", err);
  rl.close();
  process.exit(1);
});
