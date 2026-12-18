/**
 * ============================================================================
 *  SHUBHO BIBAHO — MASTER WEDDING CONFIGURATION
 * ============================================================================
 *  EVERY section on this website is customizable by buyers via:
 *   1. VERCEL ENVIRONMENT VARIABLES (Zero-Code — see .env.example)
 *   2. INTERACTIVE SETUP WIZARD (`npm run setup` — answers guided questions)
 *   3. DIRECT EDITING of this single file (`src/config/wedding.config.ts`)
 * ============================================================================
 */

export interface BilingualText {
  en: string;
  bn: string;
}

export interface StoryChapter {
  id: string;
  number: string;
  numberBn: string;
  date: BilingualText;
  location: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  poeticNote: BilingualText;
}

export interface CeremonyEvent {
  id: string;
  chapterNo: string;
  name: BilingualText;
  subtitle: BilingualText;
  date: BilingualText;
  bengaliDate: string;
  time: BilingualText;
  startIso: string;
  endIso: string;
  venueName: BilingualText;
  venueAddress: string;
  mapsUrl: string;
  illustration: string;
  ritualGuide: BilingualText;
  dressCode: BilingualText;
  paletteSwatches: { name: string; hex: string }[];
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: BilingualText;
  moment: BilingualText;
  aspect: "portrait" | "landscape" | "square";
  year: string;
}

export interface InitialBlessing {
  id: string;
  author: string;
  relation: string;
  message: string;
  timestamp: string;
}

export interface WeddingConfig {
  templateSettings: {
    defaultLanguage: "en" | "bn";
    enableFloatingPetals: boolean;
  };
  seo: {
    siteTitle: string;
    description: string;
  };
  couple: {
    bride: {
      firstName: BilingualText;
      fullName: BilingualText;
      initials: BilingualText;
      photoUrl: string;
      father: BilingualText;
      mother: BilingualText;
      address: BilingualText;
      bio: BilingualText;
    };
    groom: {
      firstName: BilingualText;
      fullName: BilingualText;
      initials: BilingualText;
      photoUrl: string;
      father: BilingualText;
      mother: BilingualText;
      address: BilingualText;
      bio: BilingualText;
    };
    hashtag: string;
    heroIllustration: string;
    footerPhotoUrl: string;
  };
  prologue: {
    mantra: string;
    mantraTranslit: string;
    preludeLines: BilingualText;
    enterWithMusicLabel: BilingualText;
    enterSilentlyLabel: BilingualText;
  };
  hero: {
    eyebrow: BilingualText;
    shloka: string;
    shlokaTranslation: BilingualText;
    cityBadge: BilingualText;
  };
  weddingDate: {
    sectionHeading: BilingualText;
    targetIso: string;
    displayDate: BilingualText;
    bengaliPanjikaDate: string;
    dayAndMuhurat: BilingualText;
    calendarSummary: string;
  };
  invitationLetter: {
    salutation: BilingualText;
    bodyParagraphs: BilingualText[];
    closingLine: BilingualText;
    signedBy: BilingualText;
  };
  story: {
    heading: BilingualText;
    subheading: BilingualText;
    illustration: string;
    chapters: StoryChapter[];
  };
  ceremonies: CeremonyEvent[];
  gallery: {
    heading: BilingualText;
    subheading: BilingualText;
    items: GalleryItem[];
  };
  venue: {
    heading: BilingualText;
    name: BilingualText;
    addressLine1: string;
    addressLine2: string;
    landmark: BilingualText;
    /** Buyer's original Google Maps share link (opens in Google Maps app/browser) */
    googleMapsUrl: string;
    /** Real Google Maps embed URL (auto-built from address or custom buyer embed link) */
    googleMapsEmbedUrl: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    hospitalityTips: {
      title: BilingualText;
      detail: BilingualText;
    }[];
  };
  music: {
    enabled: boolean;
    defaultVolume: number;
    title: string;
    subtitle: string;
    src: string;
  };
  rsvp: {
    heading: BilingualText;
    subheading: BilingualText;
    deadlineText: BilingualText;
    webhookUrl: string;
    initialBlessings: InitialBlessing[];
  };
  epilogue: {
    eyebrow: BilingualText;
    quote: BilingualText;
    awaitingLabel: BilingualText;
    familySignature: BilingualText;
    creditLine: string;
  };
}

const env = (val: string | undefined, fallback: string): string =>
  val && val.trim().length > 0 ? val.trim() : fallback;

// Couple identity
const brideFirstEn = env(process.env.NEXT_PUBLIC_BRIDE_NAME_EN, "Rituparna");
const brideFirstBn = env(process.env.NEXT_PUBLIC_BRIDE_NAME_BN, "ঋতুপর্ণা");
const brideFullEn = env(process.env.NEXT_PUBLIC_BRIDE_FULL_NAME_EN, `${brideFirstEn} Sen`);
const brideFullBn = env(process.env.NEXT_PUBLIC_BRIDE_FULL_NAME_BN, `${brideFirstBn} সেন`);

const groomFirstEn = env(process.env.NEXT_PUBLIC_GROOM_NAME_EN, "Anirban");
const groomFirstBn = env(process.env.NEXT_PUBLIC_GROOM_NAME_BN, "অনির্বাণ");
const groomFullEn = env(process.env.NEXT_PUBLIC_GROOM_FULL_NAME_EN, `${groomFirstEn} Chatterjee`);
const groomFullBn = env(process.env.NEXT_PUBLIC_GROOM_FULL_NAME_BN, `${groomFirstBn} চট্টোপাধ্যায়`);

// Main wedding date & muhurat
const weddingTargetIso = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_ISO,
  "2026-12-12T19:15:00+05:30"
);
const weddingDisplayEn = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_EN,
  "Saturday, 12 December 2026"
);
const weddingDisplayBn = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_BN,
  "শনিবার, ১২ ডিসেম্বর ২০২৬"
);
const panjikaDate = env(
  process.env.NEXT_PUBLIC_PANJIKA_DATE,
  "২৬শে অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ"
);

// Primary venue & real Google Maps link / embed
const venueNameEn = env(
  process.env.NEXT_PUBLIC_VENUE_NAME_EN,
  "Sovabazar Rajbari (Thakurdalan Courtyard)"
);
const venueNameBn = env(
  process.env.NEXT_PUBLIC_VENUE_NAME_BN,
  "শোভাবাজার রাজবাড়ি (ঠাকুরদালান প্রাঙ্গণ)"
);
const venueAddress1 = env(
  process.env.NEXT_PUBLIC_VENUE_ADDRESS_1,
  "36 Raja Nabakrishna Street, Shovabazar"
);
const venueAddress2 = env(
  process.env.NEXT_PUBLIC_VENUE_ADDRESS_2,
  "North Kolkata, West Bengal 700005, India"
);
const mapsSearchQuery = `${venueNameEn.split("(")[0].trim()}, ${venueAddress1}, ${venueAddress2}`;
const googleMapsUrl = env(
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsSearchQuery)}`
);
const googleMapsEmbedUrl = env(
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,
  `https://maps.google.com/maps?q=${encodeURIComponent(mapsSearchQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
);

// Demo placeholder 9-digit number (buyers replace with their real 10-digit WhatsApp/phone number)
const hostPhone = env(process.env.NEXT_PUBLIC_HOST_PHONE, "+91 98765 4321");
const whatsappDigits = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "987654321");

const weddingHashtag = env(
  process.env.NEXT_PUBLIC_HASHTAG,
  `#${brideFirstEn.slice(0, 4)}Weds${groomFirstEn}`
);
const heroImage = env(
  process.env.NEXT_PUBLIC_HERO_PHOTO_URL,
  "/illustrations/hero-couple.jpg"
);

export const weddingConfig: WeddingConfig = {
  templateSettings: {
    defaultLanguage:
      process.env.NEXT_PUBLIC_DEFAULT_LANG === "bn" ? "bn" : "en",
    enableFloatingPetals: true,
  },

  seo: {
    siteTitle: `${brideFirstEn} & ${groomFirstEn} — Shubho Bibaho | Bengali Wedding`,
    description: `An editorial Bengali wedding invitation celebrating the union of ${brideFullEn} and ${groomFullEn}. Join us for Ashirbad, Gaye Holud, Shubho Bibaho, and Bou Bhaat.`,
  },

  couple: {
    bride: {
      firstName: { en: brideFirstEn, bn: brideFirstBn },
      fullName: { en: brideFullEn, bn: brideFullBn },
      initials: {
        en: brideFirstEn.charAt(0).toUpperCase(),
        bn: brideFirstBn.charAt(0),
      },
      photoUrl: env(
        process.env.NEXT_PUBLIC_BRIDE_PHOTO_URL,
        "/illustrations/bride-portrait.jpg"
      ),
      father: {
        en: env(process.env.NEXT_PUBLIC_BRIDE_FATHER_EN, "Sri Debashis Sen"),
        bn: env(process.env.NEXT_PUBLIC_BRIDE_FATHER_BN, "শ্রী দেবাশিস সেন"),
      },
      mother: {
        en: env(process.env.NEXT_PUBLIC_BRIDE_MOTHER_EN, "Smt. Subhra Sen"),
        bn: env(process.env.NEXT_PUBLIC_BRIDE_MOTHER_BN, "শ্রীমতী শুভ্রা সেন"),
      },
      address: {
        en: env(
          process.env.NEXT_PUBLIC_BRIDE_ADDRESS_EN,
          "Ballygunge, Kolkata, West Bengal"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_BRIDE_ADDRESS_BN,
          "বালিগঞ্জ, কলকাতা, পশ্চিমবঙ্গ"
        ),
      },
      bio: {
        en: env(
          process.env.NEXT_PUBLIC_BRIDE_BIO_EN,
          "Architect, Rabindra Sangeet devotee, and eternal seeker of monsoon rain."
        ),
        bn: env(
          process.env.NEXT_PUBLIC_BRIDE_BIO_BN,
          "স্থপতি, রবীন্দ্রসঙ্গীত অনুরাগী ও বর্ষার বিকেলের চিরন্তন প্রেমিকা।"
        ),
      },
    },
    groom: {
      firstName: { en: groomFirstEn, bn: groomFirstBn },
      fullName: { en: groomFullEn, bn: groomFullBn },
      initials: {
        en: groomFirstEn.charAt(0).toUpperCase(),
        bn: groomFirstBn.charAt(0),
      },
      photoUrl: env(
        process.env.NEXT_PUBLIC_GROOM_PHOTO_URL,
        "/illustrations/groom-portrait.jpg"
      ),
      father: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_FATHER_EN,
          "Sri Soumitra Chatterjee"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_FATHER_BN,
          "শ্রী সৌমিত্র চট্টোপাধ্যায়"
        ),
      },
      mother: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_MOTHER_EN,
          "Smt. Nandini Chatterjee"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_MOTHER_BN,
          "শ্রীমতী নন্দিনী চট্টোপাধ্যায়"
        ),
      },
      address: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_ADDRESS_EN,
          "Shyambazar, Kolkata, West Bengal"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_ADDRESS_BN,
          "শ্যামবাজার, কলকাতা, পশ্চিমবঙ্গ"
        ),
      },
      bio: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_BIO_EN,
          "Film composer, College Street bookshop wanderer, and keeper of the finest bharer cha spots."
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_BIO_BN,
          "সুরকার, কলেজ স্ট্রিটের বইপাড়ার নিত্যসঙ্গী ও খাঁটি ভাঁড়ের চায়ের সমঝদার।"
        ),
      },
    },
    hashtag: weddingHashtag,
    heroIllustration: heroImage,
    footerPhotoUrl: env(process.env.NEXT_PUBLIC_FOOTER_PHOTO_URL, heroImage),
  },

  prologue: {
    mantra: "॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥",
    mantraTranslit: "Sri Sri Prajapataye Namah",
    preludeLines: {
      en: env(
        process.env.NEXT_PUBLIC_PROLOGUE_EN,
        "Where North Kolkata heritage meets South Kolkata rain—two melodies become one timeless Alpona."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_PROLOGUE_BN,
        "উত্তর কলকাতার বনেদিয়ানা আর দক্ষিণ কলকাতার বর্ষার সুর—দুটি মন মিলে আঁকছে এক চিরন্তন আলপনা।"
      ),
    },
    enterWithMusicLabel: {
      en: "Unseal Invitation · Play Music",
      bn: "নিমন্ত্রণ খুলুন · সানাইয়ের সুরে",
    },
    enterSilentlyLabel: {
      en: "Enter silently without music",
      bn: "সঙ্গীত ছাড়াই প্রবেশ করুন",
    },
  },

  hero: {
    eyebrow: {
      en: "Shubho Bibaho · Nimontron Potro",
      bn: "শুভ বিবাহ · সাদর নিমন্ত্রণ পত্র",
    },
    shloka: "যদেতৎ হৃদয়ং তব, তদস্তু হৃদয়ং মম।",
    shlokaTranslation: {
      en: "May this heart of yours be mine, and may this heart of mine be forever yours.",
      bn: "তোমার এই হৃদয় আমার হোক, আর আমার এই হৃদয় চিরকাল তোমার হোক।",
    },
    cityBadge: {
      en: env(process.env.NEXT_PUBLIC_CITY_BADGE_EN, "Kolkata · December 2026"),
      bn: env(process.env.NEXT_PUBLIC_CITY_BADGE_BN, "কলকাতা · অগ্রহায়ণ ১৪৩৩"),
    },
  },

  weddingDate: {
    sectionHeading: {
      en: env(
        process.env.NEXT_PUBLIC_SHUBHO_LAGNA_HEADING_EN,
        "Part the Paan Leaves for Shubho Lagna"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_SHUBHO_LAGNA_HEADING_BN,
        "পান পাতা সরিয়ে দেখুন শুভক্ষণ"
      ),
    },
    targetIso: weddingTargetIso,
    displayDate: {
      en: weddingDisplayEn,
      bn: weddingDisplayBn,
    },
    bengaliPanjikaDate: panjikaDate,
    dayAndMuhurat: {
      en: env(
        process.env.NEXT_PUBLIC_MUHURAT_EN,
        "Shubho Lagna · 7:15 PM Onwards"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_MUHURAT_BN,
        "শুভ লগ্ন · সন্ধ্যা ৭টা ১৫ মিনিট হইতে"
      ),
    },
    calendarSummary: `${brideFirstEn} & ${groomFirstEn} — Shubho Bibaho (Bengali Wedding)`,
  },

  invitationLetter: {
    salutation: {
      en: "Dearest Family & Cherished Friends,",
      bn: "সবিনয় নিবেদন,",
    },
    bodyParagraphs: [
      {
        en: `With the abundant grace of the Almighty and the warm blessings of our elders, we joyfully invite you to grace the sacred wedding union of ${brideFirstEn} and ${groomFirstEn}.`,
        bn: `পরম করুণাময়ের অসীম কৃপায় এবং গুরুজনদের সস্নেহ আশীর্বাদে আমাদের প্রিয় কন্যা ${brideFirstBn} এবং শ্রীমান ${groomFirstBn}-এর শুভ বিবাহের পুণ্য লগ্নে আপনাকে ও আপনার পরিবারকে সাদর আমন্ত্রণ জানাই।`,
      },
      {
        en: "From the golden glow of turmeric at dawn to the fragrant dusk of Shehnai, Shankhadhwani, and Shubho Drishti beneath the courtyard chandeliers—every ritual awaits the warmth of your presence.",
        bn: "ভোরের দধিমঙ্গল ও গায়ে হলুদের স্নিগ্ধ আলো থেকে শুরু করে সন্ধ্যার শঙ্খধ্বনি, সানাইয়ের সুর ও শুভদৃষ্টির পবিত্র মুহূর্ত—আমাদের এই আনন্দযজ্ঞে আপনার উজ্জ্বল উপস্থিতি ও আশীর্বাদ একান্তভাবে কাম্য।",
      },
    ],
    closingLine: {
      en: "Come bless the couple, share a feast, and make this celebration unforgettable.",
      bn: "আপনার শুভাশীর্বাদ ও স্নেহময় উপস্থিতিই আমাদের পরম প্রাপ্তি।",
    },
    signedBy: {
      en: `With warmest regards, ${groomFirstEn} & ${brideFirstEn}'s Families`,
      bn: `ইতি বিনীত, ${groomFirstBn} ও ${brideFirstBn}-এর পরিবারবর্গ`,
    },
  },

  story: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_STORY_HEADING_EN, "Amader Golpo"),
      bn: env(process.env.NEXT_PUBLIC_STORY_HEADING_BN, "আমাদের গল্প"),
    },
    subheading: {
      en: env(
        process.env.NEXT_PUBLIC_STORY_SUBHEADING_EN,
        "Four chapters scribbled across rain-washed Kolkata avenues, terracotta tea cups, and golden winters."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_STORY_SUBHEADING_BN,
        "কলকাতার বৃষ্টিভেজা গলি, ভাঁড়ের চা আর সোনালী শীতের চারটি অবিস্মরণীয় অধ্যায়।"
      ),
    },
    illustration: env(
      process.env.NEXT_PUBLIC_STORY_PHOTO_URL,
      "/illustrations/story-kolkata.svg"
    ),
    chapters: [
      {
        id: "ch-1",
        number: "01",
        numberBn: "০১",
        date: {
          en: env(process.env.NEXT_PUBLIC_STORY_1_DATE_EN, "July 2021 · Monsoon"),
          bn: env(process.env.NEXT_PUBLIC_STORY_1_DATE_BN, "শ্রাবণ ১৪২৮ · বর্ষা"),
        },
        location: {
          en: env(process.env.NEXT_PUBLIC_STORY_1_LOCATION_EN, "College Street, Boipara"),
          bn: env(process.env.NEXT_PUBLIC_STORY_1_LOCATION_BN, "কলেজ স্ট্রিট, বইপাড়া"),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_1_TITLE_EN, "Two Umbrellas & One Last Edition"),
          bn: env(process.env.NEXT_PUBLIC_STORY_1_TITLE_BN, "একটি ছাতা ও শেষ বইটির গল্প"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_1_TEXT_EN,
            "Both reached for the exact same weathered copy of Tagore's 'Sanchayita' while taking shelter from a fierce July cloudburst."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_1_TEXT_BN,
            "শ্রাবণের মুষলধারে বৃষ্টির বিকেলে এক পুরোনো বইয়ের দোকানে দুজনের হাত একসাথেই ছুঁয়েছিল রবীন্দ্রনাথের 'সঞ্চয়িতা'।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_1_NOTE_EN,
            "Neither bought the book that day; they traded phone numbers over Coffee House infusion instead."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_1_NOTE_BN,
            "বইটা সেদিন আর কেনা হয়নি—কফি হাউসের ধোঁয়া ওঠা কাপের পাশে শুরু হয়েছিল নতুন অধ্যায়।"
          ),
        },
      },
      {
        id: "ch-2",
        number: "02",
        numberBn: "০২",
        date: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_DATE_EN, "October 2022 · Sharad"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_DATE_BN, "আশ্বিন ১৪২৯ · শরৎ"),
        },
        location: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_LOCATION_EN, "Shyambazar Tram Depot"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_LOCATION_BN, "শ্যামবাজার ট্রাম ডিপো"),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_TITLE_EN, "Shiuli Mornings & Tram Route 5"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_TITLE_BN, "শিউলি ভোর ও পাঁচ নম্বর ট্রাম"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_2_TEXT_EN,
            "Mahalaya dawn walks scented with fallen shiuli flowers, clay cups of cardamom tea, and a slow tram rattling past green khorkhori shutters."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_2_TEXT_BN,
            "মহালয়ার ভোরে শিউলি কুড়োনো, এলাচ দেওয়া ভাঁড়ের চা আর খড়খড়ি জানালার পাশ দিয়ে ধীর লয়ে চলা ট্রাম।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_2_NOTE_EN,
            "That autumn, North and South Kolkata officially stopped arguing over which side had better phuchka."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_2_NOTE_BN,
            "সেই শরতেই উত্তর আর দক্ষিণ কলকাতার চিরন্তন তর্কের অবসান ঘটেছিল হাসিমুখে।"
          ),
        },
      },
      {
        id: "ch-3",
        number: "03",
        numberBn: "০৩",
        date: {
          en: env(process.env.NEXT_PUBLIC_STORY_3_DATE_EN, "December 2024 · Hemanta"),
          bn: env(process.env.NEXT_PUBLIC_STORY_3_DATE_BN, "পৌষ ১৪৩১ · শীত"),
        },
        location: {
          en: env(process.env.NEXT_PUBLIC_STORY_3_LOCATION_EN, "Prinsep Ghat, Hooghly Bank"),
          bn: env(process.env.NEXT_PUBLIC_STORY_3_LOCATION_BN, "প্রিন্সেপ ঘাট, গঙ্গাতীর"),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_3_TITLE_EN, "A Wooden Boat & A Quiet Promise"),
          bn: env(process.env.NEXT_PUBLIC_STORY_3_TITLE_BN, "গঙ্গাবক্ষে এক নীরব প্রতিশ্রুতি"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_3_TEXT_EN,
            "As twilight painted Vidyasagar Setu in molten copper, a small brass box emerged from a shawl pocket—holding a cherished heirloom ring."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_3_TEXT_BN,
            "গোধূলির আলোয় বিদ্যাসাগর সেতু যখন সোনালী রঙে রাঙা, ঠিক তখনই নৌকোর পাটাতনে বসে পরিয়ে দেওয়া হলো আশীর্বাদী আংটি।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_3_NOTE_EN,
            "The boatman smiled and sang a Bhatiyali folk verse to seal the moment."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_3_NOTE_BN,
            "মাঝি হেসে ভাটিয়ালি গান ধরেছিলেন সেই পবিত্র সন্ধ্যার সাক্ষী হয়ে।"
          ),
        },
      },
      {
        id: "ch-4",
        number: "04",
        numberBn: "০৪",
        date: {
          en: env(process.env.NEXT_PUBLIC_STORY_4_DATE_EN, "December 2026 · Agrahayan"),
          bn: env(process.env.NEXT_PUBLIC_STORY_4_DATE_BN, "অগ্রহায়ণ ১৪৩৩ · বিবাহ"),
        },
        location: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_4_LOCATION_EN,
            venueNameEn.split("(")[0].trim()
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_4_LOCATION_BN,
            venueNameBn.split("(")[0].trim()
          ),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_4_TITLE_EN, "Seven Circles & Eternal Alpona"),
          bn: env(process.env.NEXT_PUBLIC_STORY_4_TITLE_BN, "সাত পাক ও চিরন্তন আলপনা"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_4_TEXT_EN,
            "Now both families gather beneath marigold arches and glowing chandeliers to celebrate Shubho Drishti, Mala Badal, and a lifetime together."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_4_TEXT_BN,
            "এবার দুই পরিবারের মিলনমেলায় গাঁদা ফুলের তোরণ আর ঝাড়বাতির আলোয় শুভদৃষ্টি, মালাবদল ও চিরকালীন পথচলার শুরু।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_4_NOTE_EN,
            "And the most cherished part of this chapter is having you right there with us."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_4_NOTE_BN,
            "আর এই অধ্যায়ের সবচেয়ে সুন্দর অংশ—আমাদের পাশে আপনার ভালোবাসা ও আশীর্বাদ।"
          ),
        },
      },
    ],
  },

  ceremonies: [
    {
      id: "ashirbad",
      chapterNo: "I",
      name: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_NAME_EN, "Ashirbad & Aiburobhat"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_NAME_BN, "আশীর্বাদ ও আইবুড়োভাত"),
      },
      subtitle: {
        en: "The Sacred Blessing of Paddy & Durba Grass",
        bn: "ধান-দূর্বা ও স্নেহের আশীর্বাদ",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_DATE_EN, "Thursday, 10 December 2026"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_DATE_BN, "বৃহস্পতিবার, ১০ ডিসেম্বর ২০২৬"),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT1_PANJIKA, "২৪শে অগ্রহায়ণ ১৪৩৩"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_TIME_EN, "11:30 AM — 3:00 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_TIME_BN, "সকাল ১১:৩০ — দুপুর ৩:০০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT1_START_ISO, "2026-12-10T11:30:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT1_END_ISO, "2026-12-10T15:00:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_VENUE_EN, "Bride's Family Residence, Ballygunge"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_VENUE_BN, "কনের বাসভবন, বালিগঞ্জ প্লেস"),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT1_ADDRESS,
        "18B Ballygunge Place, Kolkata 700019"
      ),
      mapsUrl: env(
        process.env.NEXT_PUBLIC_EVENT1_MAPS_URL,
        "https://maps.google.com/?q=Ballygunge+Place+Kolkata"
      ),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT1_PHOTO_URL,
        "/illustrations/ritual-ashirbad.svg"
      ),
      ritualGuide: {
        en: "Elders bless the bride and groom with golden husked paddy (dhan) and fresh trefoil grass (durba) symbolizing abundance and longevity, followed by Aiburobhat—the bride and groom's celebratory final bachelor feast served on gleaming kansa platters.",
        bn: "বয়োজ্যেষ্ঠরা ধান-দূর্বা ও স্বর্ণালঙ্কার দিয়ে পাত্র-পাত্রীকে আশীর্বাদ করেন। এরপর কাঁসার থালায় সাজিয়ে পরিবেশন করা হয় ঐতিহ্যবাহী আইবুড়োভাতের মহাভোজ।",
      },
      dressCode: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_DRESS_EN, "Handloom Tussar, Jamdani or Pastel Silk"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_DRESS_BN, "তাঁত, ঢাকাই জামদানি বা হালকা তসর সিল্ক"),
      },
      paletteSwatches: [
        { name: "Ivory Silk", hex: "#F4E8D1" },
        { name: "Durba Green", hex: "#1E4D3B" },
        { name: "Lotus Rose", hex: "#C87D80" },
        { name: "Antique Gold", hex: "#C6923A" },
      ],
    },
    {
      id: "gaye-holud",
      chapterNo: "II",
      name: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_NAME_EN, "Dodhi Mongol & Gaye Holud"),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_NAME_BN, "দধিমঙ্গল ও গায়ে হলুদ"),
      },
      subtitle: {
        en: "Dawn Conch Shells & Golden Turmeric Glow",
        bn: "ভোরের শঙ্খধ্বনি ও হলুদের মাঙ্গলিক ছোঁয়া",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_DATE_EN, weddingDisplayEn),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_DATE_BN, weddingDisplayBn),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT2_PANJIKA, "২৬শে অগ্রহায়ণ ১৪৩৩ (প্রভাত)"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_TIME_EN, "9:00 AM — 12:30 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_TIME_BN, "সকাল ৯:০০ — দুপুর ১২:৩০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT2_START_ISO, "2026-12-12T09:00:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT2_END_ISO, "2026-12-12T12:30:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_VENUE_EN, venueNameEn),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_VENUE_BN, venueNameBn),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT2_ADDRESS,
        `${venueAddress1}, ${venueAddress2}`
      ),
      mapsUrl: env(process.env.NEXT_PUBLIC_EVENT2_MAPS_URL, googleMapsUrl),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT2_PHOTO_URL,
        "/illustrations/ceremony-gaye-holud.jpg"
      ),
      ritualGuide: {
        en: "Accompanied by joyful Uludhwani and Shankha, turmeric paste first touched by the groom arrives in ornate silver trays (Tattwa) with rohu fish, sweets, and saris—anointing the bride in auspicious golden radiance.",
        bn: "উলুধ্বনি ও শঙ্খধ্বনির মাঝে বরের গায়ে ছোঁয়ানো হলুদ ও তত্ত্বের ডালি এসে পৌঁছায় কনের বাড়িতে। লাল পাড় হলুদ শাড়িতে রাঙা হয়ে ওঠে সকাল।",
      },
      dressCode: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_DRESS_EN, "Marigold Yellow, Saffron & Lal-Paar Sada"),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_DRESS_BN, "হলুদ, বাসন্তী বা লাল-পাড় সাদা শাড়ি ও পাঞ্জাবি"),
      },
      paletteSwatches: [
        { name: "Holud Saffron", hex: "#E29A21" },
        { name: "Marigold", hex: "#F2B632" },
        { name: "Alta Red", hex: "#A82026" },
        { name: "Kora Cotton", hex: "#F6EFE2" },
      ],
    },
    {
      id: "shubho-bibaho",
      chapterNo: "III",
      name: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_NAME_EN, "Shubho Bibaho & Saat Paak"),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_NAME_BN, "শুভ বিবাহ ও সাত পাক"),
      },
      subtitle: {
        en: "Bor Jatri, Shubho Drishti, Mala Badal & Sindoor Daan",
        bn: "বরযাত্রী বরণ, শুভদৃষ্টি, মালাবদল ও সিঁদুরদান",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_DATE_EN, weddingDisplayEn),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_DATE_BN, weddingDisplayBn),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT3_PANJIKA, "২৬শে অগ্রহায়ণ ১৪৩৩ (সন্ধ্যা)"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_TIME_EN, "7:15 PM — Midnight"),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_TIME_BN, "সন্ধ্যা ৭:১৫ — রাত্রি পর্যন্ত"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT3_START_ISO, weddingTargetIso),
      endIso: env(process.env.NEXT_PUBLIC_EVENT3_END_ISO, "2026-12-12T23:59:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_VENUE_EN, venueNameEn),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_VENUE_BN, venueNameBn),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT3_ADDRESS,
        `${venueAddress1}, ${venueAddress2}`
      ),
      mapsUrl: env(process.env.NEXT_PUBLIC_EVENT3_MAPS_URL, googleMapsUrl),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT3_PHOTO_URL,
        "/illustrations/ceremony-biye.jpg"
      ),
      ritualGuide: {
        en: "Carried on a painted wooden pidi by her brothers, the bride circles the groom seven times (Saat Paak) hiding her eyes behind twin emerald betel leaves—until she lowers them for Shubho Drishti, their first auspicious gaze amidst Shehnai and rose petals.",
        bn: "পিঁড়িতে বসে পান পাতায় মুখ ঢেকে কনে সাতবার প্রদক্ষিণ করেন বরকে। তারপর পান পাতা সরিয়ে হয় মধুর শুভদৃষ্টি, মালাবদল, সম্প্রদান ও সিঁদুরদান।",
      },
      dressCode: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_DRESS_EN, "Banarasi Silk, Dhuti-Panjabi & Festive Heritage"),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_DRESS_BN, "বেনারসি, বালুচরী, ধুতি-পাঞ্জাবি ও সাবেকি সাজ"),
      },
      paletteSwatches: [
        { name: "Sindoor Crimson", hex: "#9E1B24" },
        { name: "Zari Gold", hex: "#C6923A" },
        { name: "Paan Emerald", hex: "#163B2D" },
        { name: "Midnight Ink", hex: "#1B1410" },
      ],
    },
    {
      id: "bou-bhaat",
      chapterNo: "IV",
      name: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_NAME_EN, "Bou Bhaat & Grand Reception"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_NAME_BN, "বৌভাত ও প্রীতিভোজ"),
      },
      subtitle: {
        en: "Bhaat-Kapor Welcome & Candlelit Heritage Feast",
        bn: "ভাত-কাপড় অনুষ্ঠান ও সান্ধ্য প্রীতিভোজ",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_DATE_EN, "Monday, 14 December 2026"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_DATE_BN, "সোমবার, ১৪ ডিসেম্বর ২০২৬"),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT4_PANJIKA, "২৮শে অগ্রহায়ণ ১৪৩৩"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_TIME_EN, "7:00 PM — 11:00 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_TIME_BN, "সন্ধ্যা ৭:০০ — রাত্রি ১১:০০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT4_START_ISO, "2026-12-14T19:00:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT4_END_ISO, "2026-12-14T23:00:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_VENUE_EN, "The Heritage Lawns, Belgian Villa"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_VENUE_BN, "দ্য হেরিটেজ লনস, বেলজিয়ান ভিলা"),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT4_ADDRESS,
        "14 Belgachia Road, North Kolkata 700037"
      ),
      mapsUrl: env(
        process.env.NEXT_PUBLIC_EVENT4_MAPS_URL,
        "https://maps.google.com/?q=Belgachia+Rajbari+Kolkata"
      ),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT4_PHOTO_URL,
        "/illustrations/ceremony-boubhaat.svg"
      ),
      ritualGuide: {
        en: "Hosted by the groom's family to welcome the new bride into her home. Following the tender afternoon Bhaat-Kapor vow, guests gather under heritage chandeliers for live Rabindra Sangeet and an extravagant multi-course Bengali royal feast.",
        bn: "নববধূকে সাদরে বরণ করে নেওয়ার আনন্দসন্ধ্যা। দুপুরে ভাত-কাপড়ের পবিত্র অঙ্গীকারের পর সন্ধ্যায় রাজকীয় বাঙালি ভূরিভোজ ও সুরের আসর।",
      },
      dressCode: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_DRESS_EN, "Royal Crimson, Champagne Gold or Velvet Formal"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_DRESS_BN, "লাল বেনারসি, সোনালী শ্যাম্পেন বা অভিজাত সান্ধ্য পোশাক"),
      },
      paletteSwatches: [
        { name: "Banarasi Red", hex: "#7E111E" },
        { name: "Champagne", hex: "#E5D3B3" },
        { name: "Rose Lotus", hex: "#B96C72" },
        { name: "Burnished Brass", hex: "#A87C32" },
      ],
    },
  ],

  gallery: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_GALLERY_HEADING_EN, "Smritir Pata"),
      bn: env(process.env.NEXT_PUBLIC_GALLERY_HEADING_BN, "স্মৃতির পাতা"),
    },
    subheading: {
      en: env(
        process.env.NEXT_PUBLIC_GALLERY_SUBHEADING_EN,
        "Curated keepsakes and cherished moments from our journey toward forever."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_GALLERY_SUBHEADING_BN,
        "আমাদের ভালোবাসা ও বাঙালি ঐতিহ্যের সযত্নে সাজানো ছবির অ্যালবাম।"
      ),
    },
    items: [
      {
        id: "gal-1",
        src: env(process.env.NEXT_PUBLIC_GALLERY_1_URL, heroImage),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_1_CAPTION_EN, "Shubho Drishti — Behind Emerald Paan Leaves"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_1_CAPTION_BN, "শুভদৃষ্টি — পান পাতার আড়ালে প্রথম দেখা"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_1_MOMENT_EN, "Plate I · The Gaze"),
          bn: "চিত্র ১ · প্রথম দৃষ্টি",
        },
        aspect: "portrait",
        year: env(process.env.NEXT_PUBLIC_GALLERY_1_YEAR, "2026"),
      },
      {
        id: "gal-2",
        src: env(process.env.NEXT_PUBLIC_GALLERY_2_URL, "/illustrations/story-kolkata.svg"),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_2_CAPTION_EN, "Monsoon Tram Rides & Bharer Cha by the Hooghly"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_2_CAPTION_BN, "গঙ্গাতীরে বর্ষার ট্রাম ও ভাঁড়ের চা"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_2_MOMENT_EN, "Plate II · Kolkata"),
          bn: "চিত্র ২ · কলকাতা",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_2_YEAR, "2022"),
      },
      {
        id: "gal-3",
        src: env(process.env.NEXT_PUBLIC_GALLERY_3_URL, "/illustrations/ritual-ashirbad.svg"),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_3_CAPTION_EN, "Dhan, Durba & The Crimson Gachkouto"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_3_CAPTION_BN, "ধান, দূর্বা ও সিঁদুরের গাছকৌটো"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_3_MOMENT_EN, "Plate III · Ashirbad"),
          bn: "চিত্র ৩ · আশীর্বাদ",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_3_YEAR, "2026"),
      },
      {
        id: "gal-4",
        src: env(process.env.NEXT_PUBLIC_GALLERY_4_URL, "/illustrations/ceremony-gaye-holud.jpg"),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_4_CAPTION_EN, "Boron Dala, Shankha-Pola & Morning Marigolds"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_4_CAPTION_BN, "বরণ ডালা, শাঁখা-পলা ও ভোরের গাঁদা"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_4_MOMENT_EN, "Plate IV · Holud"),
          bn: "চিত্র ৪ · গায়ে হলুদ",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_4_YEAR, "2026"),
      },
      {
        id: "gal-5",
        src: env(process.env.NEXT_PUBLIC_GALLERY_5_URL, "/illustrations/ceremony-biye.jpg"),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_5_CAPTION_EN, "The Crimson Palki, Topor & Shehnai Night"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_5_CAPTION_BN, "পালকি, টোপর ও সানাইয়ের রাত"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_5_MOMENT_EN, "Plate V · Bibaho"),
          bn: "চিত্র ৫ · বিবাহ বাসর",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_5_YEAR, "2026"),
      },
      {
        id: "gal-6",
        src: env(process.env.NEXT_PUBLIC_GALLERY_6_URL, "/illustrations/ceremony-boubhaat.svg"),
        caption: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_6_CAPTION_EN, "Chandeliers, Kansa Platters & Rajbari Twilight"),
          bn: env(process.env.NEXT_PUBLIC_GALLERY_6_CAPTION_BN, "ঝাড়বাতি, কাঁসার থালা ও রাজবাড়ির সন্ধ্যা"),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_6_MOMENT_EN, "Plate VI · Bou Bhaat"),
          bn: "চিত্র ৬ · বৌভাত",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_6_YEAR, "2026"),
      },
    ],
  },

  venue: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_VENUE_HEADING_EN, "Bibaho Bhaban & Kolkata Guide"),
      bn: env(process.env.NEXT_PUBLIC_VENUE_HEADING_BN, "বিবাহ বাসর ও পথনির্দেশিকা"),
    },
    name: {
      en: venueNameEn,
      bn: venueNameBn,
    },
    addressLine1: venueAddress1,
    addressLine2: venueAddress2,
    landmark: {
      en: env(
        process.env.NEXT_PUBLIC_VENUE_LANDMARK_EN,
        "3 minutes from Sovabazar Sutanuti Metro Station (Blue Line)"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_VENUE_LANDMARK_BN,
        "শোভাবাজার সুতানুটি মেট্রো স্টেশন থেকে মাত্র ৩ মিনিটের পথ"
      ),
    },
    googleMapsUrl,
    googleMapsEmbedUrl,
    phoneDisplay: hostPhone,
    phoneHref: `tel:${hostPhone.replace(/\s+/g, "")}`,
    whatsappNumber: whatsappDigits,
    hospitalityTips: [
      {
        title: {
          en: env(process.env.NEXT_PUBLIC_TIP_1_TITLE_EN, "From Netaji Subhas Airport (CCU)"),
          bn: env(process.env.NEXT_PUBLIC_TIP_1_TITLE_BN, "কলকাতা বিমানবন্দর থেকে"),
        },
        detail: {
          en: env(
            process.env.NEXT_PUBLIC_TIP_1_DETAIL_EN,
            "35 mins via VIP Road & Ultadanga Flyover. Pre-booked wedding shuttles run every 45 mins on the wedding day."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_1_DETAIL_BN,
            "ভিআইপি রোড ও উল্টোডাঙা ফ্লাইওভার হয়ে ৩৫ মিনিট। বিবাহের দিন বিশেষ গাড়ির ব্যবস্থা থাকছে।"
          ),
        },
      },
      {
        title: {
          en: env(process.env.NEXT_PUBLIC_TIP_2_TITLE_EN, "From Howrah Junction"),
          bn: env(process.env.NEXT_PUBLIC_TIP_2_TITLE_BN, "হাওড়া স্টেশন থেকে"),
        },
        detail: {
          en: env(
            process.env.NEXT_PUBLIC_TIP_2_DETAIL_EN,
            "20 mins across Howrah Bridge along Strand Road, or take the ferry to Shovabazar Ghat."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_2_DETAIL_BN,
            "হাওড়া ব্রিজ ও স্ট্র্যান্ড রোড হয়ে ২০ মিনিট, অথবা গঙ্গাবক্ষে শোভাবাজার ঘাট ফেরি।"
          ),
        },
      },
      {
        title: {
          en: env(process.env.NEXT_PUBLIC_TIP_3_TITLE_EN, "Valet & Heritage Dress Tip"),
          bn: env(process.env.NEXT_PUBLIC_TIP_3_TITLE_BN, "পার্কিং ও শীতের পরামর্শ"),
        },
        detail: {
          en: env(
            process.env.NEXT_PUBLIC_TIP_3_DETAIL_EN,
            "Complimentary valet parking at Gate 2. Mid-December Kolkata evenings are crisp (15°C)—carry a silk shawl!"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_3_DETAIL_BN,
            "২ নম্বর গেটে বিনামূল্যে ভ্যালেট পার্কিং। ডিসেম্বরের মিষ্টি শীতে সঙ্গে একটি শাল রাখবেন।"
          ),
        },
      },
    ],
  },

  music: {
    enabled: true,
    defaultVolume: 0.55,
    title: env(process.env.NEXT_PUBLIC_MUSIC_TITLE, "Shubho Bibaho"),
    subtitle: env(process.env.NEXT_PUBLIC_MUSIC_SUBTITLE, "Wedding Melody"),
    src: env(process.env.NEXT_PUBLIC_MUSIC_URL, "/audio/wedding-music.mp3"),
  },

  rsvp: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_RSVP_HEADING_EN, "RSVP & Ashirbad Wall"),
      bn: env(process.env.NEXT_PUBLIC_RSVP_HEADING_BN, "উপস্থিতি ও শুভাশীর্বাদ"),
    },
    subheading: {
      en: env(
        process.env.NEXT_PUBLIC_RSVP_SUBHEADING_EN,
        "Kindly confirm your gracious presence so we may welcome you warmly with garlands and mishti."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_RSVP_SUBHEADING_BN,
        "অনুগ্রহ করে আপনার উপস্থিতি নিশ্চিত করুন এবং নবদম্পতিকে আপনার আন্তরিক শুভাশীর্বাদ জানান।"
      ),
    },
    deadlineText: {
      en: env(process.env.NEXT_PUBLIC_RSVP_DEADLINE_EN, "Kindly Respond"),
      bn: env(process.env.NEXT_PUBLIC_RSVP_DEADLINE_BN, "অনুগ্রহ করে জানান"),
    },
    webhookUrl: env(process.env.NEXT_PUBLIC_RSVP_WEBHOOK_URL, ""),
    initialBlessings: [
      {
        id: "b-1",
        author: "Dr. Pradip & Malabika Roy",
        relation: "Family Elders · Salt Lake",
        message: `May Goddess Durga bless ${brideFirstEn} and ${groomFirstEn} with lifelong harmony, laughter, and endless warmth in their new home.`,
        timestamp: "2 days ago",
      },
      {
        id: "b-2",
        author: "Sohini & Debanjan",
        relation: "College Street Friends",
        message:
          "From sharing one umbrella at Boipara to Saat Paak beneath the courtyard chandeliers—counting down every hour to dance at the Bor Jatri!",
        timestamp: "5 days ago",
      },
      {
        id: "b-3",
        author: "Mashi & Mesho (London)",
        relation: "Bride's Aunt & Uncle",
        message:
          "Flights are booked! Cannot wait for Gaye Holud morning, fresh mishti doi, and seeing our bride behind the emerald paan leaves.",
        timestamp: "1 week ago",
      },
    ],
  },

  epilogue: {
    eyebrow: {
      en: env(process.env.NEXT_PUBLIC_FOOTER_EYEBROW_EN, "A Sweet Closing Note"),
      bn: env(process.env.NEXT_PUBLIC_FOOTER_EYEBROW_BN, "শেষের মিষ্টি কথাটি"),
    },
    quote: {
      en: env(
        process.env.NEXT_PUBLIC_FOOTER_QUOTE_EN,
        "In the union of two hearts and two families—may a timeless new story of love begin."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_FOOTER_QUOTE_BN,
        "দুটি মনের এক বন্ধনে, দুটি পরিবারের এক মিলনে—শুরু হোক ভালোবাসার এক নতুন গল্প।"
      ),
    },
    awaitingLabel: {
      en: env(process.env.NEXT_PUBLIC_FOOTER_AWAITING_EN, "Warmly awaiting your presence,"),
      bn: env(process.env.NEXT_PUBLIC_FOOTER_AWAITING_BN, "আপনাদের অপেক্ষায়,"),
    },
    familySignature: {
      en: env(
        process.env.NEXT_PUBLIC_FOOTER_FAMILY_EN,
        `${groomFirstEn} & ${brideFirstEn}'s Families`
      ),
      bn: env(
        process.env.NEXT_PUBLIC_FOOTER_FAMILY_BN,
        `${groomFirstBn} ও ${brideFirstBn}-এর পরিবার`
      ),
    },
    creditLine: `${groomFirstEn} & ${brideFirstEn} · Shubho Bibaho`,
  },
};
