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
  objectPosition?: string;
  objectFit?: "cover" | "contain";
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

const extractInitial = (name: string): string => {
  const cleaned = name
    .trim()
    .replace(
      /^(?:dr\.?|mr\.?|mrs\.?|ms\.?|prof\.?|sri|smt\.?|shri|ডাঃ|ডা\.?|শ্রী|শ্রীমতী|শ্রীমতি)\s+/i,
      ""
    )
    .trim();
  const source = cleaned.length > 0 ? cleaned : name.trim();
  return source.charAt(0).toUpperCase();
};

// Couple identity
const brideFirstEn = env(process.env.NEXT_PUBLIC_BRIDE_NAME_EN, "Dr. Medha");
const brideFirstBn = env(process.env.NEXT_PUBLIC_BRIDE_NAME_BN, "ডাঃ মেধা");
const brideFullEn = env(process.env.NEXT_PUBLIC_BRIDE_FULL_NAME_EN, "Dr. Medha Dutta");
const brideFullBn = env(process.env.NEXT_PUBLIC_BRIDE_FULL_NAME_BN, "ডাঃ মেধা দত্ত");

const groomFirstEn = env(process.env.NEXT_PUBLIC_GROOM_NAME_EN, "Dr. Amitava");
const groomFirstBn = env(process.env.NEXT_PUBLIC_GROOM_NAME_BN, "ডাঃ অমিতাভ");
const groomFullEn = env(process.env.NEXT_PUBLIC_GROOM_FULL_NAME_EN, "Dr. Amitava Rakshit");
const groomFullBn = env(process.env.NEXT_PUBLIC_GROOM_FULL_NAME_BN, "ডাঃ অমিতাভ রক্ষিত");

// Main wedding date & muhurat
const weddingTargetIso = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_ISO,
  "2027-01-29T19:15:00+05:30"
);
const weddingDisplayEn = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_EN,
  "Friday, 29th January, 2027"
);
const weddingDisplayBn = env(
  process.env.NEXT_PUBLIC_WEDDING_DATE_BN,
  "শুক্রবার, ২৯শে জানুয়ারি, ২০২৭"
);
const panjikaDate = env(
  process.env.NEXT_PUBLIC_PANJIKA_DATE,
  "১৪ই মাঘ, ১৪৩৩"
);

// Shubho Bibaho (main wedding ceremony) venue
const bibahoVenueNameEn = env(
  process.env.NEXT_PUBLIC_EVENT3_VENUE_EN,
  "Mother's Hut Banquet"
);
const bibahoVenueNameBn = env(
  process.env.NEXT_PUBLIC_EVENT3_VENUE_BN,
  "মাদার'স হাট"
);
const bibahoVenueAddress = env(
  process.env.NEXT_PUBLIC_EVENT3_ADDRESS,
  "Krishnagar, Nadia, West Bengal 741101, India"
);
const bibahoMapsUrl = env(
  process.env.NEXT_PUBLIC_EVENT3_MAPS_URL,
  "https://maps.app.goo.gl/QnWnjapvD3nppYzE7"
);

// Primary venue card (Dr. Amitava Rakshit's Home) & Google Maps link / embed
const venueNameEn = env(
  process.env.NEXT_PUBLIC_VENUE_NAME_EN,
  "Dr. Amitava Rakshit's Home"
);
const venueNameBn = env(
  process.env.NEXT_PUBLIC_VENUE_NAME_BN,
  "ডাঃ অমিতাভ রক্ষিতের বাড়ি"
);
const venueAddress1 = env(
  process.env.NEXT_PUBLIC_VENUE_ADDRESS_1,
  "Keotara, Jhapandanga"
);
const venueAddress2 = env(
  process.env.NEXT_PUBLIC_VENUE_ADDRESS_2,
  "Burdwan, West Bengal, India"
);
const mapsSearchQuery = `${venueNameEn.split("(")[0].trim()}, ${venueAddress1}, ${venueAddress2}`;
const googleMapsUrl = env(
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
  "https://maps.app.goo.gl/xkHcLGbwq8z1LwUBA"
);
const googleMapsEmbedUrl = env(
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,
  `https://maps.google.com/maps?q=${encodeURIComponent(mapsSearchQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
);

const hostPhone = env(process.env.NEXT_PUBLIC_HOST_PHONE, "+91 6294490668(Amitava)");
const whatsappDigits = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "916294490668");

const weddingHashtag = env(
  process.env.NEXT_PUBLIC_HASHTAG,
  "#অ&M_Anastomosis"
);
const heroImage = env(
  process.env.NEXT_PUBLIC_HERO_PHOTO_URL,
  "/photos/couple-hero.jpg"
);

export const weddingConfig: WeddingConfig = {
  templateSettings: {
    defaultLanguage:
      process.env.NEXT_PUBLIC_DEFAULT_LANG === "bn" ? "bn" : "en",
    enableFloatingPetals: true,
  },

  seo: {
    siteTitle: `${groomFirstEn} & ${brideFirstEn} — Shubho Bibaho | Bengali Wedding`,
    description: `An editorial Bengali wedding invitation celebrating the union of ${groomFullEn} and ${brideFullEn}. Join us for Aiburobhat, Gaye Holud, Shubho Bibaho, and Bou Bhaat & Wedding Reception.`,
  },

  couple: {
    bride: {
      firstName: { en: brideFirstEn, bn: brideFirstBn },
      fullName: { en: brideFullEn, bn: brideFullBn },
      initials: {
        en: env(
          process.env.NEXT_PUBLIC_BRIDE_INITIAL_EN,
          extractInitial(brideFirstEn)
        ),
        bn: env(
          process.env.NEXT_PUBLIC_BRIDE_INITIAL_BN,
          extractInitial(brideFirstBn)
        ),
      },
      photoUrl: env(
        process.env.NEXT_PUBLIC_BRIDE_PHOTO_URL,
        "/photos/bride.jpg"
      ),
      father: {
        en: env(process.env.NEXT_PUBLIC_BRIDE_FATHER_EN, "Shri Murari Mohan Dutta"),
        bn: env(process.env.NEXT_PUBLIC_BRIDE_FATHER_BN, "শ্রী মুরারী মোহন দত্ত"),
      },
      mother: {
        en: env(process.env.NEXT_PUBLIC_BRIDE_MOTHER_EN, "Smt. Lakshmirani Dutta"),
        bn: env(process.env.NEXT_PUBLIC_BRIDE_MOTHER_BN, "শ্রীমতি লক্ষ্মীরাণী দত্ত"),
      },
      address: {
        en: env(
          process.env.NEXT_PUBLIC_BRIDE_ADDRESS_EN,
          "Patrabazar, Krishnagar, Nadia"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_BRIDE_ADDRESS_BN,
          "পাত্রবাজার, কৃষ্ণনগর, নদীয়া"
        ),
      },
      bio: {
        en: env(
          process.env.NEXT_PUBLIC_BRIDE_BIO_EN,
          "Nuclear Medicine resident at AIG Hospitals, Hyderabad."
        ),
        bn: env(
          process.env.NEXT_PUBLIC_BRIDE_BIO_BN,
          "এআইজি হসপিটালস, হায়দ্রাবাদে নিউক্লিয়ার মেডিসিন রেসিডেন্ট।"
        ),
      },
    },
    groom: {
      firstName: { en: groomFirstEn, bn: groomFirstBn },
      fullName: { en: groomFullEn, bn: groomFullBn },
      initials: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_INITIAL_EN,
          extractInitial(groomFirstEn)
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_INITIAL_BN,
          extractInitial(groomFirstBn)
        ),
      },
      photoUrl: env(
        process.env.NEXT_PUBLIC_GROOM_PHOTO_URL,
        "/photos/groom.jpg"
      ),
      father: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_FATHER_EN,
          "Shri Bhaktidhan Rakshit"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_FATHER_BN,
          "শ্রী ভক্তিধন রক্ষিত"
        ),
      },
      mother: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_MOTHER_EN,
          "Smt. Kajal Rakshit"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_MOTHER_BN,
          "শ্রীমতি কাজল রক্ষিত"
        ),
      },
      address: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_ADDRESS_EN,
          "Keotara, Jhapandanga, Burdwan"
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_ADDRESS_BN,
          "কেওটাড়া, ঝাঁপানডাঙ্গা, বর্ধমান"
        ),
      },
      bio: {
        en: env(
          process.env.NEXT_PUBLIC_GROOM_BIO_EN,
          "General Surgery resident at Bankura Sammilani Medical College."
        ),
        bn: env(
          process.env.NEXT_PUBLIC_GROOM_BIO_BN,
          "বাঁকুড়া সম্মিলনী মেডিকেল কলেজে জেনারেল সার্জারি রেসিডেন্ট।"
        ),
      },
    },
    hashtag: weddingHashtag,
    heroIllustration: heroImage,
    footerPhotoUrl: env(
      process.env.NEXT_PUBLIC_FOOTER_PHOTO_URL,
      "/illustrations/footer-caricature-v3.png"
    ),
  },

  prologue: {
    mantra: "॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥",
    mantraTranslit: "Sri Sri Prajapataye Namah",
    preludeLines: {
      en: env(
        process.env.NEXT_PUBLIC_PROLOGUE_EN,
        "The Irreversible #অ&M_Anastomosis\n— Yeh toh ho na hi tha!"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_PROLOGUE_BN,
        "অপরিবর্তনীয় #অ&M_Anastomosis\n— ইয়ে তো হো না হি থা!"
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
    shloka: "যদিদং হৃদয়ং তব, তদস্তু হৃদয়ং মম।",
    shlokaTranslation: {
      en: "May this heart of yours be mine, and may this heart of mine be forever yours.",
      bn: "তোমার এই হৃদয় আমার হোক, আর আমার এই হৃদয় চিরকাল তোমার হোক।",
    },
    cityBadge: {
      en: env(process.env.NEXT_PUBLIC_CITY_BADGE_EN, "29th January 2027"),
      bn: env(process.env.NEXT_PUBLIC_CITY_BADGE_BN, "২৯শে জানুয়ারি ২০২৭"),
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
        "7:15 PM Onwards"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_MUHURAT_BN,
        "শুভ লগ্ন · সন্ধ্যা ৭টা ১৫ মিনিট হইতে"
      ),
    },
    calendarSummary: `${groomFirstEn} & ${brideFirstEn} — Shubho Bibaho (Bengali Wedding)`,
  },

  invitationLetter: {
    salutation: {
      en: "Dearest Family & Cherished Friends,",
      bn: "সবিনয় নিবেদন,",
    },
    bodyParagraphs: [
      {
        en: `With the warm abundant blessings of the Almighty and our elders, we joyfully invite you to grace the sacred wedding reception ceremony of our beloved son ${groomFirstEn} and ${brideFirstEn} on 31st January 2027.`,
        bn: `পরম করুণাময়ের অসীম কৃপায় এবং গুরুজনদের সস্নেহ আশীর্বাদে আমাদের প্রিয় পুত্র ${groomFirstBn} এবং ${brideFirstBn}-এর শুভ বৌভাত ও প্রীতিভোজের পুণ্য লগ্নে আগামী ৩১শে জানুয়ারি, ২০২৭ (১৬ই মাঘ, ১৪৩৩) তারিখে সন্ধ্যায় আপনাকে সপরিবার সাদর আমন্ত্রণ জানাই।`,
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
      en: "With warmest regards, The Rakshit Family",
      bn: "ইতি বিনীত, রক্ষিত পরিবার",
    },
  },

  story: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_STORY_HEADING_EN, "Sequential Serendipity"),
      bn: env(process.env.NEXT_PUBLIC_STORY_HEADING_BN, "আমাদের গল্প"),
    },
    subheading: {
      en: process.env.NEXT_PUBLIC_STORY_SUBHEADING_EN ?? "",
      bn: process.env.NEXT_PUBLIC_STORY_SUBHEADING_BN ?? "",
    },
    illustration: env(
      process.env.NEXT_PUBLIC_STORY_PHOTO_URL,
      "/illustrations/story-serendipity.jpg"
    ),
    chapters: [
      {
        id: "ch-1",
        number: "01",
        numberBn: "০১",
        date: {
          en: process.env.NEXT_PUBLIC_STORY_1_DATE_EN ?? "",
          bn: process.env.NEXT_PUBLIC_STORY_1_DATE_BN ?? "",
        },
        location: {
          en: env(process.env.NEXT_PUBLIC_STORY_1_LOCATION_EN, "Merryland Nursing Home, Kolkata"),
          bn: env(process.env.NEXT_PUBLIC_STORY_1_LOCATION_BN, "মেরিল্যান্ড নার্সিং হোম, কলকাতা"),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_1_TITLE_EN, "The Prelude"),
          bn: env(process.env.NEXT_PUBLIC_STORY_1_TITLE_BN, "মুখবন্ধ"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_1_TEXT_EN,
            "Neither family hailed from Kolkata, yet by some beautiful twist of fate, tiny Amitava & Medha arrived into the world a few months apart at the very same place in Kolkata, delivered by the very same renowned Dr. B. N. Chakraborty."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_1_TEXT_BN,
            "দুই পরিবারের কেউই কলকাতার বাসিন্দা ছিলেন না—তবুও নিয়তির অপূর্ব খেলায় মাত্র কয়েক মাসের ব্যবধানে ছোট্ট অমিতাভ ও মেধা পৃথিবীতে এসেছিল কলকাতার একই নার্সিং হোমে, প্রখ্যাত ডাঃ বি. এন. চক্রবর্তীর হাত ধরে।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_1_NOTE_EN,
            "A curious coincidence indeed! Or was it destiny quietly scripting the prelude to their eternal saga?"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_1_NOTE_BN,
            "নিছক কাকতালীয়! নাকি নিয়তি নীরবে লিখে রাখছিল তাদের চিরন্তন ভালোবাসার মুখবন্ধ?"
          ),
        },
      },
      {
        id: "ch-2",
        number: "02",
        numberBn: "০২",
        date: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_DATE_EN, "October 2015"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_DATE_BN, "আশ্বিন ১৪২২"),
        },
        location: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_LOCATION_EN, "ESI Medical College"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_LOCATION_BN, "ইএসআই মেডিকেল কলেজ"),
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_2_TITLE_EN, "Jab We Med"),
          bn: env(process.env.NEXT_PUBLIC_STORY_2_TITLE_BN, "জব উই মেড"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_2_TEXT_EN,
            "A chance encounter in the college corridors, to a choice made within the very first month—to be each other's person. What ensued was a quintessential med school melody: lectures, exams, canteen convos, failures, ambitions & delirious dramas."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_2_TEXT_BN,
            "কলেজের করিডোরে এক হঠাৎ দেখা থেকে প্রথম মাসেই একে অপরের প্রিয় মানুষ হয়ে ওঠার সিদ্ধান্ত। তারপর শুরু হলো মেডিকেল কলেজের সেই চিরচেনা সুর—লেকচার, পরীক্ষা, ক্যান্টিনের আড্ডা, ব্যর্থতা, স্বপ্ন আর উন্মাদ নাটকীয়তা।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_2_NOTE_EN,
            "Yet through the whirlwind of MBBS days, they literally grew up hand in hand with much more than a degree."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_2_NOTE_BN,
            "তবুও এমবিবিএসের সেই ঝোড়ো দিনগুলোতে হাতে হাত রেখে তারা বেড়ে উঠেছে—শুধু একটি ডিগ্রির চেয়েও অনেক বেশি কিছু নিয়ে।"
          ),
        },
      },
      {
        id: "ch-3",
        number: "03",
        numberBn: "০৩",
        date: {
          en: process.env.NEXT_PUBLIC_STORY_3_DATE_EN ?? "",
          bn: process.env.NEXT_PUBLIC_STORY_3_DATE_BN ?? "",
        },
        location: {
          en: process.env.NEXT_PUBLIC_STORY_3_LOCATION_EN ?? "",
          bn: process.env.NEXT_PUBLIC_STORY_3_LOCATION_BN ?? "",
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_3_TITLE_EN, "Miles & Milestones"),
          bn: env(process.env.NEXT_PUBLIC_STORY_3_TITLE_BN, "পথচলা"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_3_TEXT_EN,
            "Through endless uncertain months of PG entrance preparation to demanding days of residency, theirs is a journey of going & growing through it all. Being 1500 kms apart for 3 years has only brought them closer. Through every setback & triumph they discovered that with the right person, one need not choose between ambition & affection or career & companionship."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_3_TEXT_BN,
            "পিজি এন্ট্রান্স প্রস্তুতির অনিশ্চিত মাসগুলো থেকে রেসিডেন্সির ব্যস্ত দিন—সবকিছুর মধ্য দিয়ে এগিয়ে চলা ও একসাথে বেড়ে ওঠার এক পথচলা। তিন বছর ১৫০০ কিমি দূরে থেকেও দূরত্ব তাদের আরও কাছেই এনেছে। প্রতিটি ব্যর্থতা আর জয়ের মাঝে তারা বুঝেছে, সঠিক মানুষ পাশে থাকলে স্বপ্ন আর ভালোবাসা কিংবা ক্যারিয়ার আর সঙ্গীত্বের মধ্যে কোনো একটিকে বেছে নিতে হয় না।"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_3_NOTE_EN,
            "Here's to building a future, and building it together; one milestone at a time."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_3_NOTE_BN,
            "এবার একসাথে একটি ভবিষ্যৎ গড়ে তোলার পালা—একটি একটি মাইলফলক পেরিয়ে।"
          ),
        },
      },
      {
        id: "ch-4",
        number: "04",
        numberBn: "০৪",
        date: {
          en: process.env.NEXT_PUBLIC_STORY_4_DATE_EN ?? "",
          bn: process.env.NEXT_PUBLIC_STORY_4_DATE_BN ?? "",
        },
        location: {
          en: process.env.NEXT_PUBLIC_STORY_4_LOCATION_EN ?? "",
          bn: process.env.NEXT_PUBLIC_STORY_4_LOCATION_BN ?? "",
        },
        title: {
          en: env(process.env.NEXT_PUBLIC_STORY_4_TITLE_EN, "Maach, Mishti & Matrimony"),
          bn: env(process.env.NEXT_PUBLIC_STORY_4_TITLE_BN, "মাছ, মিষ্টি ও ম্যাট্রিমোনি"),
        },
        excerpt: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_4_TEXT_EN,
            "When a Bardhaman Ghoti decides to adjoin with a Krishnagar Bangal; besides romance, some very serious culinary negotiations are to be met to maintain the Maach-Mishti diplomacy. In the fight between Alu Posto-Chingri Malaikari-Sitabhog-Mihidana vs Kochur Loti-Ilish Paturi-Sorpuria-Sorbhaja, peace is never an option but fish is!"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_4_TEXT_BN,
            "বর্ধমানের ঘটি আর কৃষ্ণনগরের বাঙাল যখন একসূত্রে বাঁধা পড়তে চলেছে, তখন প্রেমের পাশাপাশি মাছ-মিষ্টির কূটনীতি বজায় রাখতে কিছু গুরুতর ভোজ-বৈঠক আবশ্যক! আলু পোস্তর পক্ষ না কচুর লতির দল, চিংড়ির মালাইকারি না ইলিশের পাতুরি—এই লড়াইয়ে মীমাংসা কঠিন, মিষ্টিমুখে মিল হোক, কিন্তু মাছের প্রশ্নে বাঙালি চিরকাল আপসহীন!"
          ),
        },
        poeticNote: {
          en: env(
            process.env.NEXT_PUBLIC_STORY_4_NOTE_EN,
            "So, the final verdict stands as “Let the Mutton raise the heat, as long as the Doi is sweet.”"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_STORY_4_NOTE_BN,
            "অতএব, চূড়ান্ত রায় হলো—“মাটন যতই ঝাল হোক, দইটা মিষ্টি হলেই চলবে।”"
          ),
        },
      },
    ],
  },

  ceremonies: [
    {
      id: "aiburobhat",
      chapterNo: "I",
      name: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_NAME_EN, "Aiburobhat"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_NAME_BN, "আইবুড়োভাত"),
      },
      subtitle: {
        en: "The Celebratory Final Feast Before the Wedding",
        bn: "বিবাহের আগে ঐতিহ্যবাহী আইবুড়োভাতের মহাভোজ",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_DATE_EN, "Thursday, 28th January, 2027"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_DATE_BN, "বৃহস্পতিবার, ২৮শে জানুয়ারি, ২০২৭"),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT1_PANJIKA, "১৩ই মাঘ, ১৪৩৩"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_TIME_EN, "1:00 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_TIME_BN, "দুপুর ১:০০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT1_START_ISO, "2027-01-28T13:00:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT1_END_ISO, "2027-01-28T15:00:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT1_VENUE_EN, "Keotara, Jhapandanga"),
        bn: env(process.env.NEXT_PUBLIC_EVENT1_VENUE_BN, "কেওটাড়া, ঝাঁপানডাঙ্গা"),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT1_ADDRESS,
        "Burdwan, West Bengal"
      ),
      mapsUrl: env(
        process.env.NEXT_PUBLIC_EVENT1_MAPS_URL,
        "https://maps.app.goo.gl/xkHcLGbwq8z1LwUBA"
      ),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT1_PHOTO_URL,
        "/illustrations/ritual-aiburobhat.jpg"
      ),
      ritualGuide: {
        en: "A joyful, heartfelt family feast celebrating the couple's final bachelor meal before the wedding—served with traditional delicacies on gleaming kansa platters amidst laughter, blessings, and warm nostalgia.",
        bn: "বিবাহের আগে পাত্র-পাত্রীর শেষ আইবুড়ো ভোজ—পরিবারের ভালোবাসা, হাসি-আড্ডা ও আশীর্বাদের মাঝে কাঁসার থালায় সাজিয়ে পরিবেশন করা হয় ঐতিহ্যবাহী বাঙালি মহাভোজ।",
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
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT2_PANJIKA, "১৪ই মাঘ, ১৪৩৩ (প্রভাত)"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_TIME_EN, "9:00 AM — 12:30 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_TIME_BN, "সকাল ৯:০০ — দুপুর ১২:৩০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT2_START_ISO, "2027-01-29T09:00:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT2_END_ISO, "2027-01-29T12:30:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT2_VENUE_EN, "Keotara, Jhapandanga"),
        bn: env(process.env.NEXT_PUBLIC_EVENT2_VENUE_BN, "কেওটাড়া, ঝাঁপানডাঙ্গা"),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT2_ADDRESS,
        "Burdwan, West Bengal"
      ),
      mapsUrl: env(
        process.env.NEXT_PUBLIC_EVENT2_MAPS_URL,
        "https://maps.app.goo.gl/xkHcLGbwq8z1LwUBA"
      ),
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
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT3_PANJIKA, "১৪ই মাঘ, ১৪৩৩ (সন্ধ্যা)"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT3_TIME_EN, "7:15 PM — Midnight"),
        bn: env(process.env.NEXT_PUBLIC_EVENT3_TIME_BN, "সন্ধ্যা ৭:১৫ — রাত্রি পর্যন্ত"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT3_START_ISO, weddingTargetIso),
      endIso: env(process.env.NEXT_PUBLIC_EVENT3_END_ISO, "2027-01-29T23:59:00+05:30"),
      venueName: {
        en: bibahoVenueNameEn,
        bn: bibahoVenueNameBn,
      },
      venueAddress: bibahoVenueAddress,
      mapsUrl: bibahoMapsUrl,
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT3_PHOTO_URL,
        "/illustrations/ritual-shubho-bibaho.jpg"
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
        en: env(process.env.NEXT_PUBLIC_EVENT4_NAME_EN, "Bou Bhaat & Wedding Reception"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_NAME_BN, "বৌভাত ও প্রীতিভোজ"),
      },
      subtitle: {
        en: "Bhaat-Kapor Welcome & Heritage Feast",
        bn: "ভাত-কাপড় অনুষ্ঠান ও সান্ধ্য প্রীতিভোজ",
      },
      date: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_DATE_EN, "Sunday, 31st January, 2027"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_DATE_BN, "রবিবার, ৩১শে জানুয়ারি, ২০২৭"),
      },
      bengaliDate: env(process.env.NEXT_PUBLIC_EVENT4_PANJIKA, "১৬ই মাঘ, ১৪৩৩ (সন্ধ্যা)"),
      time: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_TIME_EN, "7:00 PM — 11:00 PM"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_TIME_BN, "সন্ধ্যা ৭:০০ — রাত্রি ১১:০০"),
      },
      startIso: env(process.env.NEXT_PUBLIC_EVENT4_START_ISO, "2027-01-31T19:00:00+05:30"),
      endIso: env(process.env.NEXT_PUBLIC_EVENT4_END_ISO, "2027-01-31T23:00:00+05:30"),
      venueName: {
        en: env(process.env.NEXT_PUBLIC_EVENT4_VENUE_EN, "Keotara, Jhapandanga"),
        bn: env(process.env.NEXT_PUBLIC_EVENT4_VENUE_BN, "কেওটাড়া, ঝাঁপানডাঙ্গা"),
      },
      venueAddress: env(
        process.env.NEXT_PUBLIC_EVENT4_ADDRESS,
        "Burdwan, West Bengal"
      ),
      mapsUrl: env(
        process.env.NEXT_PUBLIC_EVENT4_MAPS_URL,
        "https://maps.app.goo.gl/xkHcLGbwq8z1LwUBA"
      ),
      illustration: env(
        process.env.NEXT_PUBLIC_EVENT4_PHOTO_URL,
        "/illustrations/ritual-bou-bhaat.jpg"
      ),
      ritualGuide: {
        en: "Hosted by our family to welcome the new bride into her home. Following the tender afternoon Bhaat-Kapor vow, guests gather under heritage chandeliers for live Rabindra Sangeet and an extravagant multi-course Bengali royal feast.",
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
      en: env(process.env.NEXT_PUBLIC_GALLERY_HEADING_EN, "Memoirs"),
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
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_1_URL,
          "/photos/smriti-1-college-corridor-v2.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_1_CAPTION_EN,
            "Cupid in the ESI corridors"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_1_CAPTION_BN,
            "ইএসআই-এর করিডোরে প্রেমের ছোঁয়া"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_1_MOMENT_EN, "Plate I · Where It Began"),
          bn: "চিত্র ১ · শুরুর দিন",
        },
        aspect: "portrait",
        year: env(process.env.NEXT_PUBLIC_GALLERY_1_YEAR, "2015"),
        objectPosition: "50% 38%",
      },
      {
        id: "gal-2",
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_2_URL,
          "/photos/smriti-2-doctors-together.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_2_CAPTION_EN,
            "One Degree Hotter"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_2_CAPTION_BN,
            "এক ডিগ্রি উষ্ণতর"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_2_MOMENT_EN, "Plate II · Convocation"),
          bn: "চিত্র ২ · সমাবর্তন",
        },
        aspect: "square",
        year: env(process.env.NEXT_PUBLIC_GALLERY_2_YEAR, "2021"),
        objectPosition: "50% 18%",
      },
      {
        id: "gal-3",
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_3_URL,
          "/photos/smriti-3-ladakh-v2.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_3_CAPTION_EN,
            "Through all the highs, and definitely the lows"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_3_CAPTION_BN,
            "সব উঁচু-নিচু পথ পেরিয়ে একসাথে"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_3_MOMENT_EN, "Plate III · La La Ladakh"),
          bn: "চিত্র ৩ · লা লা লাদাখ",
        },
        aspect: "landscape",
        year: env(process.env.NEXT_PUBLIC_GALLERY_3_YEAR, "2022"),
        objectPosition: "50% 42%",
      },
      {
        id: "gal-4",
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_4_URL,
          "/photos/smriti-3-couple-aig.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_4_CAPTION_EN,
            "Dr. Medha is going nuclear – one nucleus at a time at AIG Hyderabad!"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_4_CAPTION_BN,
            "এআইজি হায়দ্রাবাদে নিউক্লিয়ার মেডিসিন রেসিডেন্সি — ডাঃ মেধার নতুন অধ্যায়!"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_4_MOMENT_EN, "Plate IV · AIG Hospitals"),
          bn: "চিত্র ৪ · এআইজি হাসপাতাল",
        },
        aspect: "portrait",
        year: env(process.env.NEXT_PUBLIC_GALLERY_4_YEAR, "2023"),
        objectFit: "contain",
      },
      {
        id: "gal-5",
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_5_URL,
          "/photos/smriti-4-couple-bsmc.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_5_CAPTION_EN,
            "Dr. Amitava's Day one of being the knotty surgeon"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_5_CAPTION_BN,
            "বাঁকুড়া মেডিকেল কলেজে সার্জারি রেসিডেন্সির প্রথম দিন — ডাঃ অমিতাভের নতুন অধ্যায়!"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_5_MOMENT_EN, "Plate V · B. S. Medical College"),
          bn: "চিত্র ৫ · বাঁকুড়া মেডিকেল কলেজ",
        },
        aspect: "portrait",
        year: env(process.env.NEXT_PUBLIC_GALLERY_5_YEAR, "2025"),
        objectFit: "contain",
      },
      {
        id: "gal-6",
        src: env(
          process.env.NEXT_PUBLIC_GALLERY_6_URL,
          "/photos/smriti-6-highway-proposal-v3.jpg"
        ),
        caption: {
          en: env(
            process.env.NEXT_PUBLIC_GALLERY_6_CAPTION_EN,
            "SHE asked! And informed consent has been provided & documented"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_GALLERY_6_CAPTION_BN,
            "ও জিজ্ঞেস করল! আর সম্মতিপত্র সই হয়ে নথিভুক্তও হয়ে গেছে"
          ),
        },
        moment: {
          en: env(process.env.NEXT_PUBLIC_GALLERY_6_MOMENT_EN, "Plate VI · Forever"),
          bn: "চিত্র ৬ · চিরন্তন",
        },
        aspect: "portrait",
        year: env(process.env.NEXT_PUBLIC_GALLERY_6_YEAR, "2026"),
        objectPosition: "50% 34%",
      },
    ],
  },

  venue: {
    heading: {
      en: env(process.env.NEXT_PUBLIC_VENUE_HEADING_EN, "Reception Venue & Burdwan Guide"),
      bn: env(process.env.NEXT_PUBLIC_VENUE_HEADING_BN, "বৌভাত ও পথনির্দেশিকা"),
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
        "Near Jhapandanga Railway Station, Purba Bardhaman"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_VENUE_LANDMARK_BN,
        "ঝাঁপানডাঙ্গা রেলওয়ে স্টেশনের নিকটে, পূর্ব বর্ধমান"
      ),
    },
    googleMapsUrl,
    googleMapsEmbedUrl,
    phoneDisplay: hostPhone,
    phoneHref: `tel:${hostPhone.replace(/[^\d+]/g, "")}`,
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
            "Comfortable drive via Durgapur Expressway (NH 19) toward Jhapandanga, Purba Bardhaman."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_1_DETAIL_BN,
            "দুর্গাপুর এক্সপ্রেসওয়ে (এনএইচ ১৯) হয়ে গাড়িতে ঝাঁপানডাঙ্গা, পূর্ব বর্ধমানে পৌঁছানো যায়।"
          ),
        },
      },
      {
        title: {
          en: env(process.env.NEXT_PUBLIC_TIP_2_TITLE_EN, "From Jhapandanga Railway Station"),
          bn: env(process.env.NEXT_PUBLIC_TIP_2_TITLE_BN, "ঝাঁপানডাঙ্গা রেলওয়ে স্টেশন থেকে"),
        },
        detail: {
          en: env(
            process.env.NEXT_PUBLIC_TIP_2_DETAIL_EN,
            "Easy local auto or e-rickshaw ride straight to Keotara, Jhapandanga from the station."
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_2_DETAIL_BN,
            "স্টেশনের বাইরে থেকে টোটো বা অটো করে খুব সহজেই কেওটাড়া, ঝাঁপানডাঙ্গায় পৌঁছানো যায়।"
          ),
        },
      },
      {
        title: {
          en: env(process.env.NEXT_PUBLIC_TIP_3_TITLE_EN, "Winter Evening Tip"),
          bn: env(process.env.NEXT_PUBLIC_TIP_3_TITLE_BN, "শীতের সন্ধ্যার পরামর্শ"),
        },
        detail: {
          en: env(
            process.env.NEXT_PUBLIC_TIP_3_DETAIL_EN,
            "Late January evenings in Burdwan are cool and pleasant—please carry a light shawl or jacket!"
          ),
          bn: env(
            process.env.NEXT_PUBLIC_TIP_3_DETAIL_BN,
            "জানুয়ারির শেষের মিষ্টি শীতে সঙ্গে একটি হালকা শাল বা জ্যাকেট রাখবেন।"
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
    initialBlessings: [],
  },

  epilogue: {
    eyebrow: {
      en: env(process.env.NEXT_PUBLIC_FOOTER_EYEBROW_EN, "A Sweet Closing Note"),
      bn: env(process.env.NEXT_PUBLIC_FOOTER_EYEBROW_BN, "শেষের মিষ্টি কথাটি"),
    },
    quote: {
      en: env(
        process.env.NEXT_PUBLIC_FOOTER_QUOTE_EN,
        "In the union of two hearts and two families—may this timeless story of love continue."
      ),
      bn: env(
        process.env.NEXT_PUBLIC_FOOTER_QUOTE_BN,
        "সবারে করি আহ্বান\nএসো উৎসুক চিত্তে, এসো আনন্দিত প্রাণ।।\nহৃদয় দেহ পাতি, হেথাকার দিবা রাতি\nকরুক নবজীবন দান।।"
      ),
    },
    awaitingLabel: {
      en: env(process.env.NEXT_PUBLIC_FOOTER_AWAITING_EN, "Warmly awaiting your presence,"),
      bn: env(process.env.NEXT_PUBLIC_FOOTER_AWAITING_BN, "আপনাদের অপেক্ষায়,"),
    },
    familySignature: {
      en: env(
        process.env.NEXT_PUBLIC_FOOTER_FAMILY_EN,
        "The Rakshit Family"
      ),
      bn: env(
        process.env.NEXT_PUBLIC_FOOTER_FAMILY_BN,
        "রক্ষিত পরিবার"
      ),
    },
    creditLine: `${groomFirstEn} & ${brideFirstEn} · Shubho Bibaho`,
  },
};
