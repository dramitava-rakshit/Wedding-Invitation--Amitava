HOW TO ADD YOUR OWN BRIDE, GROOM & COUPLE PHOTOS
================================================

1. Drop your photos right into this `public/photos/` folder:
   - `bride.jpg`        -> Bride's portrait photo (shown in Kone Pokkho family card)
   - `groom.jpg`        -> Groom's portrait photo (shown in Bor Pokkho family card)
   - `couple-hero.jpg`  -> Optional main Hero couple portrait (or keep the default fine-art illustration)
   - `gallery-1.jpg` through `gallery-6.jpg` -> Optional pre-wedding gallery photos

2. Then set those paths in EITHER:
   - Vercel Dashboard -> Project Settings -> Environment Variables (see `.env.example`), e.g.:
     NEXT_PUBLIC_BRIDE_PHOTO_URL=/photos/bride.jpg
     NEXT_PUBLIC_GROOM_PHOTO_URL=/photos/groom.jpg
     NEXT_PUBLIC_HERO_PHOTO_URL=/photos/couple-hero.jpg
   - OR run `npm run setup` to answer the interactive questions
   - OR edit `src/config/wedding.config.ts` directly.

You can also paste direct HTTPS photo links (e.g., from Cloudinary or Imgur) into Vercel Environment Variables with zero file uploads!
