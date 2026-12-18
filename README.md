# Shubho Bibaho — Luxury Editorial Bengali Wedding Invitation (Next.js)

An heirloom-grade, typography-focused, illustration-rich **Bengali Wedding Invitation** crafted with **Next.js (App Router)**, **GSAP**, **Lenis smooth scrolling**, **Motion**, and **Tailwind CSS**.

Every section is 100% customizable by buyers when setting up on **Vercel**—including **Bride & Groom portraits, Father/Mother/Address details (`পিতা / মাতা / ঠিকানা`), Amader Golpo story chapters, Paan-Leaf Shubho Lagna countdown, all 4 ceremony dates/times/venues, Smritir Pata gallery photos, original Google Maps embed & link, RSVP WhatsApp number, looping background music, and the arched Epilogue footer**.

---

## Buyer Setup Guide (3 Easy Ways to Customize & Host on Vercel)

### Option 1: Zero-Code Setup Directly on Vercel (Recommended!)
1. Push or upload this folder to GitHub, then import it at **[vercel.com/new](https://vercel.com/new)**.
   *(Tip for Sellers: Share a 1-click Vercel Deploy button URL with `?env=...` from `.env.example` so Vercel automatically asks buyers for Bride/Groom names, Father/Mother/Address, photo URLs, dates, ceremony times, Google Maps link, and WhatsApp number during setup!)*
2. In Vercel's **Environment Variables** step, paste any variables from **[`.env.example`](./.env.example)** you wish to personalize:
   - **Groom & Bride (`পাত্র ও পাত্রী`):** `NEXT_PUBLIC_GROOM_FULL_NAME_BN`, `NEXT_PUBLIC_GROOM_FATHER_BN`, `NEXT_PUBLIC_GROOM_MOTHER_BN`, `NEXT_PUBLIC_GROOM_ADDRESS_BN`, `NEXT_PUBLIC_GROOM_PHOTO_URL`, `NEXT_PUBLIC_BRIDE_FULL_NAME_BN`, `NEXT_PUBLIC_BRIDE_FATHER_BN`, `NEXT_PUBLIC_BRIDE_MOTHER_BN`, `NEXT_PUBLIC_BRIDE_ADDRESS_BN`, `NEXT_PUBLIC_BRIDE_PHOTO_URL`
   - **Amader Golpo:** `NEXT_PUBLIC_STORY_1_TITLE_EN` .. `NEXT_PUBLIC_STORY_4_TEXT_EN`, `NEXT_PUBLIC_STORY_PHOTO_URL`
   - **Paan-Leaf Countdown:** `NEXT_PUBLIC_WEDDING_DATE_ISO`, `NEXT_PUBLIC_WEDDING_DATE_EN`, `NEXT_PUBLIC_WEDDING_DATE_BN`, `NEXT_PUBLIC_PANJIKA_DATE`
   - **The Four Sacred Celebrations:** `NEXT_PUBLIC_EVENT1_*` through `NEXT_PUBLIC_EVENT4_*` (date, time, venue, address, Google Maps link)
   - **Smritir Pata Gallery:** `NEXT_PUBLIC_GALLERY_1_URL` .. `NEXT_PUBLIC_GALLERY_6_URL` + captions
   - **Bibaho Bhaban & Real Google Maps:** `NEXT_PUBLIC_VENUE_NAME_EN`, `NEXT_PUBLIC_VENUE_ADDRESS_1`, `NEXT_PUBLIC_GOOGLE_MAPS_URL` (your original Google Maps share link) & optional `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`
   - **RSVP & WhatsApp:** `NEXT_PUBLIC_HOST_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` *(demo uses a 9-digit placeholder `987654321` — replace with your 10-digit WhatsApp number with country code, e.g. `919830012345`)*
   - **Footer Portrait & Closing Quote:** `NEXT_PUBLIC_FOOTER_PHOTO_URL`, `NEXT_PUBLIC_FOOTER_QUOTE_BN`, `NEXT_PUBLIC_FOOTER_QUOTE_EN`
3. Click **Deploy** — live in ~30 seconds!

### Option 2: Interactive Q&A Setup Wizard (`npm run setup`)
```bash
npm install
npm run setup     # Answers guided questions and writes .env.local
npm run dev       # Preview locally at http://localhost:3000
npx vercel --prod # Deploy live to Vercel
```

### Option 3: Edit Everything in One File
Open **[`src/config/wedding.config.ts`](./src/config/wedding.config.ts)** to edit any detail directly. Drop custom photos into `public/photos/` (see `public/photos/README.txt`) or replace `public/audio/wedding-music.mp3` with your preferred wedding song.
