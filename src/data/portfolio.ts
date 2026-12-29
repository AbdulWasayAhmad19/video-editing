export type Reel = {
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  /** Local file under `public/reels`. Set this or `driveId`. */
  video?: string;
  /** Google Drive file id. The file must be shared as "Anyone with the link". */
  driveId?: string;
  /** File name in Drive when this text was written. Renaming the file replaces the text with the new name. */
  driveName?: string;
  poster: string;
  /** Short silent clip that plays on scroll. Filled in from `src/data/clips.ts`. */
  clip?: string;
  duration?: string;
  tools: string[];
  year?: string;
  /** Overrides the format label, e.g. "4:5 Vertical". */
  format?: string;
  /** Defaults to "portrait" (9:16). Use "landscape" for 16:9 videos. */
  orientation?: "portrait" | "landscape";
};

export type ReelSection = {
  id: string;
  title: string;
  description: string;
  /** Drive folders whose videos belong in this section. */
  driveFolders?: string[];
  reels: Reel[];
};

/** A reel that streams from Google Drive, using Drive's own thumbnail as the poster. */
const driveReel = (reel: Omit<Reel, "poster" | "video"> & { driveId: string; poster?: string }): Reel => ({
  ...reel,
  // Set `poster` by hand when the frame Drive picks is too dark to see.
  poster: reel.poster ?? `https://drive.google.com/thumbnail?id=${reel.driveId}&sz=w800`,
});

export type Job = {
  company: string;
  role: string;
  period: string;
  points: string[];
  link?: { label: string; url: string };
};

export const portfolio = {
  header: {
    name: "Abdul Wasay Ahmad",
    title: "Short-Form Video Editor | UGC & Social Media Ads | Podcast Clips",
    location: "Lahore, Pakistan",
    email: "wasayvisuals12@gmail.com",
    /** WhatsApp number, digits only. Leave empty to hide the button. */
    whatsapp: "923091407087",
    /** Served from `public/`. */
    cv: "/Abdul_Wasay_Ahmad_CV.pdf",
    links: [
      { name: "Instagram", url: "https://www.instagram.com/wasayvisuals12/" },
    ],
  },
  about:
    "I'm Abdul Wasay, a video editor and creative content producer working remotely with brands, agencies and creators worldwide. I make video ads, Reels, podcast edits and YouTube content from script to final cut: writing the scripts and hooks, producing the voice-overs, and editing in CapCut and Adobe Premiere Pro. I've worked with agencies and brands, and I manage and edit Supra Boyz, a YouTube channel with 88K subscribers. I edit 2–3 short-form videos a day alongside podcast episodes, deliver on time, and I'm open to new clients, so I can work for you too.",

  /** Mirrors the CV. Update both together. */
  experience: [
    {
      company: "Cereal Box",
      role: "Video Editor & Creative Content Producer",
      period: "December 2026 – Present",
      points: [
        "Run ad and Reels campaigns end to end: concept, script, voice-over, edit and delivery.",
        "Write ad scripts and hooks, produce voice-overs and build video ads from scratch in CapCut and Adobe Premiere Pro.",
        "Add motion graphics, animated text, transitions and sound design, and adapt each ad for Instagram, TikTok, Facebook and YouTube.",
      ],
    },
    {
      company: "Question Mark Production",
      role: "Video Editor",
      period: "August 2026 – December 2026",
      points: [
        "Edited long-form podcast episodes and cut them into short-form clips for Reels, TikTok and YouTube Shorts.",
        "Produced product ad Reels from scratch: wrote the script, created the visuals and edited the final ad.",
        "Added captions, music and color grading in CapCut and Adobe Premiere Pro.",
      ],
    },
    {
      company: "AdSpectra",
      role: "Video Editor & Social Media Content Creator",
      period: "June 2025 – August 2026",
      points: [
        "Edited Reels from scratch for brands and businesses, including commercial ads, UGC videos and speaker reels.",
        "Built hooks, dynamic captions, motion graphics and clean transitions, and handled client revisions through to platform-ready delivery.",
      ],
    },
    {
      company: "Supra Boyz",
      role: "YouTube Channel Manager & Video Editor",
      period: "September 2024 – Present",
      link: { label: "Watch the channel", url: "https://www.youtube.com/@supraboyz" },
      points: [
        "Manage a channel with 88K subscribers and 12.5M+ total views, from idea research to editing and publishing.",
        "Write scripts, hooks and storylines for long-form videos and YouTube Shorts.",
        "Edit long-form videos and create Shorts from them with dynamic pacing, captions, motion graphics and sound design.",
      ],
    },
    {
      company: "Leaders Academy",
      role: "Social Media Page Manager",
      period: "2025 – Present",
      points: [
        "Plan, edit and publish Reels, posts and promotional graphics for courses, admissions and events, and reply to comments and messages.",
      ],
    },
    {
      company: "Gondal Law Associates",
      role: "Social Media Page Manager",
      period: "2025 – Present",
      points: [
        "Plan content calendars, write captions and publish video and graphic content on Facebook and Instagram, and handle client inquiries.",
      ],
    },
  ] as Job[],
  education: "Bachelor's Degree in Computer Science, COMSATS University Islamabad, Lahore Campus, 2026",
  languages: ["English", "Urdu", "Punjabi"],

  principles: [
    {
      title: "Hook in 3 seconds",
      description:
        "Every reel opens on the strongest frame — a neon sign, a sizzling grill, a storefront reveal — so viewers don't swipe away.",
    },
    {
      title: "Rhythm & beat sync",
      description:
        "Cuts, zooms and transitions land on the beat. Trending audio, speed ramps and motion text keep the energy high from the first frame to the last.",
    },
    {
      title: "Color that sells",
      description:
        "Clean color grading and sharp text overlays make food look tasty, products look premium and shops look busy.",
    },
    {
      title: "Fast edits, on-time delivery",
      description:
        "I work at a fast editing pace and keep you updated from the first cut to the final file, so every project reaches you on time.",
    },
  ],

  /** Reels are read from this public Drive folder; see `src/lib/drive.ts`. */
  drive: {
    folderId: "1wIyDGYdtVvVSsGZsFOvMOYjathFKcbOl",
    /** Files to leave off the site. This one looks like a copy of "5 (1).mp4". */
    hiddenFiles: ["17GUde2S1FqbvdNFjaQzywgR0EpkUF-eY"],
  },

  /** Client Projects, split into sections. Each section gets its own player on the page. */
  reelSections: [
    {
      id: "talking-head",
      driveFolders: ["1bAfwnPe1BusbgLDtMoEqUwVkx7ipTwM6"],
      title: "Talking head reels",
      description: "On-camera videos with captions, motion text and clean cuts.",
      reels: [
        driveReel({
          slug: "talking-head-credit",
          title: "Credit Limits",
          client: "Talking head",
          category: "Talking Head",
          description: "On-camera credit advice with bold captions and an animated limit bar.",
          driveId: "1mG9FFFMiP_WIyyjqZxS9zydtYqLBklha",
          driveName: "talking head.mp4",
          tools: ["Captions", "Motion Text"],
        }),
        driveReel({
          slug: "talking-head-classic",
          title: "Clean & Classic",
          client: "Talking head",
          category: "Talking Head",
          description: "A simple, clean talking-head edit with small captions.",
          driveId: "1qbCDEXAWa31PTdSoD8byrnluZxo6ynzD",
          driveName: "talking head clean and classic.mp4",
          tools: ["Captions"],
        }),
      ],
    },
    {
      id: "documentaries",
      driveFolders: ["1o8mS_kWdB-79mwwlZkbrqygoeSZsDkGu"],
      title: "Documentaries",
      description: "Short documentaries on history, money and technology, told with archive-style visuals and motion text.",
      reels: [
        driveReel({
          slug: "doc-pacemaker",
          title: "The Pacemaker Story",
          client: "Documentary",
          category: "Documentary",
          description: "How the pacemaker came to be, in black and white with yellow highlights.",
          driveId: "1vZJLzedqMmYs6plUGxS5-KYRKOTgNq5S",
          driveName: "creatives.mp4",
          poster: "/reels/covers/pacemaker-story.jpg",
          tools: ["Motion Text"],
        }),
        driveReel({
          slug: "doc-dollar",
          title: "The American Dollar",
          client: "Documentary",
          category: "Documentary",
          description: "The history behind the words printed on the dollar bill.",
          driveId: "17bFa0_orKHAabXtXPADeBB6_9l8TUyAm",
          driveName: "creatives 2.mp4",
          tools: ["Motion Text"],
        }),
        driveReel({
          slug: "doc-ai-switch",
          title: "The AI Switch",
          client: "Documentary",
          category: "Documentary",
          description: "Which AI models big companies are moving to, told with bold type.",
          driveId: "1KFt5I-2_9OWdKQTmmFzWJwSm2XAneC_V",
          driveName: "David Abitbol, revealed the switch at the AI.mp4",
          tools: ["Motion Text"],
        }),
        driveReel({
          slug: "doc-palantir",
          title: "The Power We Fear",
          client: "Documentary",
          category: "Documentary",
          description: "A minimal, graphic-led look at Palantir.",
          driveId: "12ESUef-SoEZ-iSrwg7ppfR-APHrI-Ws7",
          driveName: "we need and the power we fear.mp4",
          tools: ["Motion Graphics"],
        }),
        driveReel({
          slug: "doc-biggest-ipo",
          title: "The Biggest IPO in History",
          client: "Documentary",
          category: "Documentary",
          description: "The story of a record stock market listing.",
          driveId: "1G7NgdxsjvSrTTMAvJ1zhXJXzYfexFng2",
          driveName: "The biggest IPO in history.mp4",
          orientation: "landscape",
          format: "4:3",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "doc-schwarzman",
          title: "Steve Schwarzman",
          client: "Documentary",
          category: "Documentary",
          description: "Widescreen business story about investor Steve Schwarzman.",
          driveId: "1cnmbScL1dy-0_h5VenPVpFC-SzpCWpMk",
          driveName: "Steve Schwarzman gave a bond trader.mp4",
          orientation: "landscape",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "doc-home-alone",
          title: "Home Alone",
          client: "Documentary",
          category: "Documentary",
          description: "A warm Christmas story about the film Home Alone.",
          driveId: "1PVp9lFHpa6TjV1QClxJ6GVEFKryWEfgV",
          driveName: "Home Alone.mp4",
          orientation: "landscape",
          format: "4:3",
          tools: ["Captions"],
        }),
      ],
    },
    {
      id: "food-speed-ramps",
      driveFolders: ["1kF4jeZIEX8Wb1NoC62uf5oSDKSv_rKdC"],
      title: "Food speed ramps",
      description:
        "High-energy venue reels built on speed ramps.",
      reels: [
        driveReel({
          slug: "pizza-bar",
          title: "Pizza Bar",
          client: "Pizza Bar",
          category: "Food & Restaurants",
          description: "Speed-ramp reel for a pizza bar, made in After Effects.",
          driveId: "10ra6PUEr2mwlzOk8OD665lDw4Q2F1xOY",
          driveName: "Pizza bar (after effects)",
          tools: ["After Effects", "Speed Ramps"],
        }),
        driveReel({
          slug: "grand-cafe",
          title: "Grand Cafe",
          client: "Grand Cafe",
          category: "Food & Restaurants",
          description: "Night-time reel opening on the neon sign.",
          driveId: "1kq-zODWhyJAV3-QSiokgqpp2JA8ZeK4j",
          driveName: "Grand cafe",
          tools: ["Speed Ramps"],
        }),
        driveReel({
          slug: "chiki-wiki",
          title: "Chiki Wiki",
          client: "Chiki Wiki",
          category: "Food & Restaurants",
          description: "Exterior-to-interior speed-ramp reel.",
          driveId: "1cuBrr0UBWxmXr5e5K5JITbMWFDqEKHNb",
          driveName: "Chiki wiki.mp4",
          tools: ["Speed Ramps"],
        }),
        driveReel({
          slug: "trouville",
          title: "Trouville",
          client: "Trouville",
          category: "Food & Restaurants",
          description: "Venue reel with a framed, tilted opening on the sign.",
          driveId: "1VaVsXneg-uA90_tBHQRua0SRaZZXyuJT",
          driveName: "Trouville",
          tools: ["Speed Ramps"],
        }),
        driveReel({
          slug: "adiba",
          title: "Adiba",
          client: "Adiba",
          category: "Food & Restaurants",
          description: "Walk-in reel through the restaurant space.",
          driveId: "1ti6Dfv0sAWWV9I3YSL3WyfQHzHTAUXUk",
          driveName: "Adiba",
          tools: ["Speed Ramps"],
        }),
        driveReel({
          slug: "storefront-ramp",
          title: "Storefront Ramp",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Fast storefront opening into the food shots.",
          driveId: "1cBmGXLAVBtElSs8tXUw2Cdi-vlhtpi39",
          driveName: "d.mp4",
          tools: ["Speed Ramps"],
        }),
      ],
    },
    {
      id: "product-ads",
      driveFolders: ["1X12jwnN8No0SL-Cuha_dYbt53FGTGL0F"],
      title: "Product ads",
      description:
        "Short vertical ads for products, built around a quick hook and close-up shots.",
      reels: [
        driveReel({
          slug: "zipper-ad-1",
          title: "Ten by Ten Zipper Ad 1",
          client: "Ten by Ten",
          category: "Product Ad",
          description: "Close-up product ad showing the zipper in use on a pouch.",
          driveId: "1oe0KQzPRh6EwzUyb8Me2N1BB7hlB3HIF",
          driveName: "ad 2 (1).mp4",
          tools: ["Product Close-Ups"],
        }),
        driveReel({
          slug: "zipper-ad-2",
          title: "Ten by Ten Zipper Ad 2",
          client: "Ten by Ten",
          category: "Product Ad",
          description: "Second cut for the zipper campaign, with hands-on shots on a bag.",
          driveId: "1nLtOH0jy1e7z_-LNMIWFcgTUzPU4vgjb",
          driveName: "Sequence 01.mp4",
          tools: ["Product Close-Ups"],
        }),
        driveReel({
          slug: "couple-hook-ad",
          title: "Couple Hook Ad",
          client: "Product ad",
          category: "Product Ad",
          description: "Couple-led ad that opens on a bold on-screen text hook.",
          driveId: "1lhbkdZOXrsVXcJxx4BDFUM-Rt6SfpUxu",
          driveName: "1 (1).mp4",
          tools: ["Text Hook"],
        }),
        driveReel({
          slug: "anniversary-gift-ad",
          title: "Anniversary Gift Ad",
          client: "Product ad",
          category: "Product Ad",
          description: "Gift-box ad told from the customer's point of view, led by on-screen text.",
          driveId: "1DyhV3QwcTzdeckWGHVFJ3NW-90Cb6zPB",
          driveName: "2 (3).mp4",
          tools: ["Text Hook"],
        }),
      ],
    },
    {
      id: "ai-promotional-reels",
      driveFolders: ["1_WAhVGrpc4qg0EbEhS_wS-P0sCxMGVqB"],
      title: "AI promotional reels",
      description:
        "Brand ads built with AI-generated footage, then cut, graded and finished by hand — no shoot, no studio.",
      reels: [
        driveReel({
          slug: "ai-farm-ad",
          title: "Farm-to-Pack Ad",
          client: "Product ad",
          category: "AI Promo",
          description: "Realistic AI-made product ad set in a corn field, with a presenter introducing the pack.",
          driveId: "1tDnVz86W1TcB0EjEHQlo0T2NfWOw5lGD",
          driveName: "realistic farm ad.mp4",
          tools: ["AI Video"],
        }),
        {
          slug: "ai-roja-perfume",
          title: "Roja Perfume",
          client: "Roja",
          category: "AI Promo",
          description:
            "Sunset-by-the-sea perfume ad made from AI-generated shots — slow, cinematic pacing that ends on the bottle and the brand line.",
          video: "/reels/ai-roja-perfume.mp4",
          poster: "/reels/ai-roja-perfume.jpg",
          duration: "0:10",
          tools: ["AI Video", "Color Grade", "Sound Design"],
          year: "2026",
          orientation: "landscape",
        },
        {
          slug: "ai-elva-watches",
          title: "Elva Watches",
          client: "Elva",
          category: "AI Promo",
          description:
            "Luxury watch ad created with AI visuals — a soft morning mood leading into the box reveal and gold close-ups.",
          video: "/reels/ai-elva-watches.mp4",
          poster: "/reels/ai-elva-watches.jpg",
          duration: "0:10",
          tools: ["AI Video", "Color Grade", "Product Reveal"],
          year: "2026",
        },
      ],
    },
    {
      id: "ugc-reels",
      driveFolders: ["1VY2k_aUz8zJ0-JgyR27u86tYuVUpxzTt"],
      title: "UGC reels",
      description:
        "Creator-style ads that open on a problem or a question and use captions to hold attention.",
      reels: [
        driveReel({
          slug: "ugc-firefighter",
          title: "Firefighter Story",
          client: "UGC ad",
          category: "UGC",
          description: "On-camera story ad with word-by-word captions.",
          driveId: "1yVcdaNcLY4CNSnNhP-D3r98e03F7ToDP",
          driveName: "3.mp4",
          tools: ["Animated Captions"],
        }),
        driveReel({
          slug: "ugc-speaker",
          title: "What If I Told You",
          client: "UGC ad",
          category: "UGC",
          description: "Presenter-led ad that opens on a question, with captions throughout.",
          driveId: "1uSJhULHrDnaRKWIJSU8bm2m9jJi4VslL",
          driveName: "5 (1).mp4",
          tools: ["Animated Captions"],
        }),
        driveReel({
          slug: "ugc-stain-sheet",
          title: "Stain Remover Sheet",
          client: "UGC ad",
          category: "UGC",
          description: "Product demo that leads with its main claim as a text hook.",
          driveId: "1vQVAAU_HnKxdSig2af29-1u16dXnMQRt",
          driveName: "7.mp4",
          tools: ["Text Hook"],
          format: "4:5 Vertical",
        }),
        driveReel({
          slug: "ugc-acne",
          title: "Acne Hook Ad",
          client: "UGC ad",
          category: "UGC",
          description: "Skincare ad that opens on the viewer's problem.",
          driveId: "1gJdxW_Owo09uOB2S70F7gwpehz_WCo8j",
          driveName: "2 (1).mp4",
          tools: ["Text Hook"],
        }),
        driveReel({
          slug: "ugc-device-demo",
          title: "Device Demo",
          client: "UGC ad",
          category: "UGC",
          description: "First-person demo of a handheld device used at home.",
          driveId: "1SM3XeR484h8bAP_6Tt8KFtJxMB7xrVQ_",
          driveName: "15.mp4",
          tools: ["Product Demo"],
        }),
        driveReel({
          slug: "ugc-body",
          title: "Body Care Ad",
          client: "UGC ad",
          category: "UGC",
          description: "Body care ad with bold keyword captions.",
          driveId: "1P1oo0jcDuE5w1EkGjM8yS3khE25Ha8Nq",
          driveName: "23.mp4",
          tools: ["Motion Text"],
        }),
      ],
    },
    {
      id: "charity-ads",
      driveFolders: ["1QEyC5Pow1w093Kj3_AJIHeBn3N8pzU0f"],
      title: "Charity appeal ads",
      description:
        "Donation appeals for humanitarian aid, edited for social media.",
      reels: [
        driveReel({
          slug: "aid-donation-ad",
          title: "Donation Appeal",
          client: "Global aid campaign",
          category: "Charity",
          description: "Donation ad showing food distribution to families.",
          driveId: "11NZAl6eqi_fkAefIN3FWeP0S_zMwT-9D",
          driveName: "GFA_Donation_Ad_v9.mp4",
          tools: ["Storytelling"],
        }),
        driveReel({
          slug: "aid-gaza",
          title: "Gaza Appeal",
          client: "Global aid campaign",
          category: "Charity",
          description: "Appeal film that opens on damaged buildings in Gaza.",
          driveId: "1NnVLqK-nhaTl6NYzQLPweh1Yo0C1nDC-",
          poster: "/reels/covers/gaza-appeal.jpg",
          driveName: "e171e9c7917f768cf9a8ad324a1f61bc_1.mp4",
          tools: ["Storytelling"],
        }),
      ],
    },
    {
      id: "animation",
      driveFolders: ["1Xlasw3fjsWsd5uZM5YCS6qQOFCa-iboR"],
      title: "Criminology Files animation",
      description: "Animated true-crime stories.",
      reels: [
        driveReel({
          slug: "criminology-files",
          title: "Criminology Files: Spy Woman",
          client: "Criminology Files",
          category: "3D Animation",
          description: "Animated true-crime short with captions.",
          driveId: "1Ec0nMGNdItB3tDDlVBXyuqHa5eqTD14C",
          driveName: "spy woman.mp4",
          tools: ["3D Animation", "Captions"],
        }),
      ],
    },
    {
      id: "promo-reels",
      title: "Business promo reels",
      description:
        "Shot on location and edited for restaurants, real estate, electronics and retail businesses.",
      reels: [
        {
          slug: "raw-district-by-imtiaz",
          title: "Raw District by Imtiaz",
          client: "Raw District by Imtiaz",
          category: "Real Estate",
          description:
            "On-camera project reel for Raw District by Imtiaz — location shots near the metro, animated word-by-word captions and clean cuts that keep viewers watching to the end.",
          video: "/reels/raw-district-by-imtiaz.mp4",
          poster: "/reels/raw-district-by-imtiaz.jpg",
          duration: "0:48",
          tools: ["CapCut", "Animated Captions", "Color Grade"],
          year: "2026",
        },
        {
          slug: "murshid-fast-food",
          title: "Murshid Fast Food",
          client: "Murshid Fast Food",
          category: "Food & Restaurants",
          description:
            "Storefront-to-kitchen promo reel: exterior reveal, dining area and quick food shots cut to the beat with smooth transitions.",
          video: "/reels/murshid-fast-food.mp4",
          poster: "/reels/murshid-fast-food.jpg",
          duration: "0:20",
          tools: ["CapCut", "Color Grade", "Beat Sync"],
          year: "2026",
        },
        {
          slug: "alkhair-food-planet",
          title: "Alkhair Food Planet",
          client: "Alkhair Food Planet",
          category: "Food & Restaurants",
          description:
            "Neon-sign reveal and fast menu highlights cut to trending audio — short, loud and made for Instagram Reels.",
          video: "/reels/alkhair-food-planet.mp4",
          poster: "/reels/covers/alkhair-food-planet.jpg",
          duration: "0:09",
          tools: ["CapCut", "Speed Ramp", "Transitions"],
          year: "2026",
        },
        {
          slug: "abdullah-electronics",
          title: "Abdullah Electronics",
          client: "Abdullah Electronics",
          category: "Retail & Stores",
          description:
            "Showroom walkthrough with product close-ups, motion text and clean pacing to show off the range and the space.",
          video: "/reels/abdullah-electronics.mp4",
          poster: "/reels/abdullah-electronics.jpg",
          duration: "0:33",
          tools: ["Premiere Pro", "Motion Text", "Color Grade"],
          year: "2026",
        },
        {
          slug: "zamzam-store",
          title: "Zamzam Departmental Store",
          client: "Zamzam Departmental Store",
          category: "Retail & Stores",
          description:
            "Street-to-shelf reveal with zoom transitions and bright color grading so the store looks welcoming and well-stocked.",
          video: "/reels/zamzam-store.mp4",
          poster: "/reels/zamzam-store.jpg",
          duration: "0:11",
          tools: ["CapCut", "Zoom Transitions", "Color Grade"],
          year: "2026",
        },
      ],
    },
    {
      id: "captioned-food",
      driveFolders: ["1MnI1Wu6SwDPTf-14N3WDswrRAgnxiGsJ"],
      title: "Captioned restaurant reels",
      description:
        "Food and venue reels with bold titles and captions that carry the offer.",
      reels: [
        driveReel({
          slug: "eden-cafe",
          title: "Eden Cafe",
          client: "SG Halal Deals",
          category: "Food & Restaurants",
          description: "Reel announcing that the cafe is now halal certified.",
          driveId: "1swxDgxc5zCG9KirLILNli278Qq9nf6Wa",
          driveName: "Eden cafe 1",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "yaki-zakana-99",
          title: "Yaki Zakana 99",
          client: "SG Halal Deals",
          category: "Food & Restaurants",
          description: "Reel announcing the restaurant's halal certification and its grilled fish offer.",
          driveId: "14Czb1_wIpV4U6byzxE-P1jYI7Y2mv-jp",
          driveName: "Ec 2",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "western-halal-spot",
          title: "Western Halal Spot",
          client: "SG Halal Deals",
          category: "Food & Restaurants",
          description: "Wallet-friendly western menu shown in fast food close-ups.",
          driveId: "1N0YlOnZNhIYqnvtROAWaYjOsIkFMf6WG",
          driveName: "Ec3",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "the-royals-cafe",
          title: "The Royals Cafe",
          client: "SG Halal Deals",
          category: "Food & Restaurants",
          description: "Mee siam buddy meal offer, with the deal in the opening title.",
          driveId: "1cwvVi3sz9lmizvfy0XAhsL2LJPOWq1Fa",
          driveName: "Ec4",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "chai-green-1",
          title: "Chai Green 1",
          client: "Chai Green",
          category: "Food & Restaurants",
          description: "Table spread and interior reel for the restaurant.",
          driveId: "1Y56b-HCw8ovxaFT99KT1us1XNV9du70m",
          driveName: "chai green 1",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "chai-green-2",
          title: "Chai Green 2",
          client: "Chai Green",
          category: "Food & Restaurants",
          description: "Arrival and exterior reel for the same restaurant.",
          driveId: "1FCo-GUo5nyjEYAlodf3n9NxDTa3AwjiK",
          driveName: "chai green 2",
          tools: ["Captions"],
        }),
        driveReel({
          slug: "staff-story",
          title: "Meet the Team",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Staff member speaking to camera, with captions.",
          driveId: "1knUGWmLjeLIGjOMcov3b-oPBa4YIfjEv",
          driveName: "Sequence 3",
          tools: ["Captions"],
        }),
      ],
    },
    {
      id: "classic-food",
      driveFolders: ["1U05z8dfwapbOgQ9jK-UaayJC_BStDqus"],
      title: "Classic food reels",
      description:
        "Clean, steady cuts that keep the focus on the food and the venue.",
      reels: [
        driveReel({
          slug: "orchard-restaurant",
          title: "Orchard Restaurant",
          client: "Orchard Restaurant",
          category: "Food & Restaurants",
          description: "Venue reel opening on the lit restaurant sign.",
          driveId: "1syUcOk-IYpR6VspZPloSzw0If-7oPWU2",
          driveName: "5 .mp4",
          tools: [],
        }),
        driveReel({
          slug: "hala-burger",
          title: "Burger Drive-Up",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Burger restaurant reel that opens with arriving at the storefront.",
          driveId: "1EmRpDtXPeo2vw6LjsV5cg8MEOTH9lJKU",
          driveName: "2.mp4",
          tools: [],
        }),
        driveReel({
          slug: "the-bgr-burger",
          title: "Burger Brand Film",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Widescreen burger film with a title reveal.",
          driveId: "1IBVCnb-DwSxjHCS_gj1Wyv5ncAGXOrC8",
          poster: "/reels/covers/burger-brand-film.jpg",
          driveName: "1.mp4",
          tools: [],
          orientation: "landscape",
        }),
        driveReel({
          slug: "charcoal-grill",
          title: "Charcoal Grill",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Widescreen close-ups of skewers over hot charcoal.",
          driveId: "1lZ10cWuMkH8lhUcVyXzsq7iLfxtPBsTt",
          driveName: "4.mp4",
          tools: [],
          orientation: "landscape",
        }),
        driveReel({
          slug: "flatbread",
          title: "Off the Pan",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Low-light kitchen close-ups.",
          driveId: "1WHXO5Db9vWwqYOCLhT6dDyCV-nUhJdUi",
          poster: "/reels/covers/off-the-pan.jpg",
          driveName: "3.mp4",
          tools: [],
        }),
        driveReel({
          slug: "dslr-venue",
          title: "DSLR Venue Reel",
          client: "Restaurant client",
          category: "Food & Restaurants",
          description: "Venue reel edited from DSLR footage.",
          driveId: "1jfPNLfTsZlHvSVXUin5ct9z2pTzQg1gF",
          driveName: "6 dslr shoot.mp4",
          tools: ["DSLR Footage"],
        }),
      ],
    },
    {
      id: "car-speed-ramps",
      driveFolders: ["1df47yW1Wg4yUb49G6fVuKZemway1sfNd"],
      title: "Car speed ramps",
      description:
        "Car edits with speed ramps and a strong color mood.",
      reels: [
        driveReel({
          slug: "porsche-speed-ramp",
          title: "Porsche",
          client: "Car edit",
          category: "Automotive",
          description: "Porsche speed ramp edit.",
          driveId: "1h_0JKGIybBimc6OW2Gj6pW093cQBMa3L",
          driveName: "porshe speed ramp.mp4",
          tools: ["Speed Ramps"],
        }),
        driveReel({
          slug: "audi-speed-ramp",
          title: "Audi",
          client: "Car edit",
          category: "Automotive",
          description: "Audi edit with speed ramps made in After Effects.",
          driveId: "1MmigXHjRT5l7BRBpGxK3HXwrsU8HK3WU",
          driveName: "audi after effects speed ramp.mp4",
          tools: ["After Effects", "Speed Ramps"],
        }),
        driveReel({
          slug: "toyota-supra",
          title: "Toyota Supra",
          client: "Car edit",
          category: "Automotive",
          description: "Speed-ramp edit of a red Toyota Supra.",
          driveId: "1_8ROurHIeXOYsgqScAbPQtvENQq41BCI",
          driveName: "toyota supra.mp4",
          tools: ["Speed Ramps"],
        }),
      ],
    },
    {
      id: "before-after",
      title: "Before & after edits",
      description:
        "Raw footage on one side, the finished edit on the other — captions, color, zooms and motion text added.",
      reels: [
        {
          slug: "before-after-1",
          title: "Talking-Head Edit",
          client: "Client edit",
          category: "Before & After",
          description:
            "A plain on-camera clip turned into a polished reel with bold captions, zoom punches and a cleaner grade.",
          video: "/reels/before-after-1.mp4",
          poster: "/reels/before-after-1.jpg",
          duration: "0:22",
          tools: ["CapCut", "Captions", "Color Grade"],
          year: "2026",
        },
        {
          slug: "before-after-2",
          title: "Consultant Reel",
          client: "Client edit",
          category: "Before & After",
          description:
            "Sit-down interview footage reworked with animated keyword captions and tighter cuts to keep viewers watching.",
          video: "/reels/before-after-2.mp4",
          poster: "/reels/before-after-2.jpg",
          duration: "0:40",
          tools: ["CapCut", "Motion Text", "Beat Sync"],
          year: "2026",
        },
        {
          slug: "before-after-3",
          title: "Office Promo",
          client: "Client edit",
          category: "Before & After",
          description:
            "Office and product footage lifted with color correction, reframing and on-brand text overlays.",
          video: "/reels/before-after-3.mp4",
          poster: "/reels/before-after-3.jpg",
          duration: "0:27",
          tools: ["CapCut", "Color Grade", "Reframing"],
          year: "2026",
        },
      ],
    },
  ] as ReelSection[],

  services: [
    {
      id: "reels",
      title: "Promo Reels",
      description:
        "15–60 second vertical reels for Instagram, TikTok and Facebook that show off your shop, your food or your products — edited remotely from the footage you send.",
      highlights: [
        { title: "Edited Remotely", desc: "Send your storefront, interior or product clips from anywhere" },
        { title: "Made for Vertical", desc: "9:16 framing, safe zones and captions for mobile" },
        { title: "Trending Audio", desc: "Cut to the sounds people are already watching" },
      ],
      tags: ["Instagram Reels", "TikTok", "Facebook", "9:16", "Promo"],
    },
    {
      id: "editing",
      title: "Short-Form Editing",
      description:
        "Send me your raw clips — I cut, color, caption and sync them to audio, and hand back a ready-to-post reel within 48 hours.",
      highlights: [
        { title: "On-Time Delivery", desc: "Fast editing, with updates until the final file is in your hands" },
        { title: "Auto Captions", desc: "Clean, on-brand subtitles that keep silent viewers watching" },
        { title: "Color Grading", desc: "Food that looks fresh, products that look premium" },
      ],
      tags: ["CapCut", "Premiere Pro", "Captions", "Podcast Clips", "48h Turnaround"],
    },
    {
      id: "motion",
      title: "Motion Text & Branding",
      description:
        "Animated logos, price cards, offer stickers and text overlays that match your brand across every video you post.",
      highlights: [
        { title: "Logo Animations", desc: "Short intros and outros with your logo" },
        { title: "Price & Offer Cards", desc: "Animated callouts for deals and menus" },
        { title: "Consistent Look", desc: "Fonts, colors and layouts reused across reels" },
      ],
      tags: ["After Effects", "Canva", "Motion Graphics", "Typography"],
    },
  ],

  /** Tools grouped for the marquee + toolkit grid. */
  skills: [
    { category: "Software", items: ["Premiere Pro", "After Effects", "CapCut", "Canva"] },
    { category: "AI Tools", items: ["Google Flow", "Higgsfield"] },
    {
      category: "Video Editing",
      items: ["Short-Form", "Long-Form", "Video Ads", "Podcast Editing", "UGC", "Motion Graphics", "Animated Captions", "Color Grading", "Sound Design"],
    },
    {
      category: "Creative",
      items: ["Scriptwriting", "Hook Writing", "Storytelling", "Ad Concepts", "Voice-Over", "Content Planning", "Copywriting"],
    },
    { category: "Platforms", items: ["Instagram", "TikTok", "YouTube", "Facebook", "LinkedIn"] },
  ],
};
