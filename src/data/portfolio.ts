export type SocialPlatform = "github" | "linkedin" | "email";

export type LayoutStyle = 1 | 2 | 3 | 4 | 5 | 6;

export type ClientCategory = "web" | "3d" | "motion" | "brand";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  imageSrc: string;
  respImageSrc?: string;
  videoSrc?: string;
  alt: string;
}

export interface SiteConfig {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  roleTitle: string;
  tagline: string;
  heroBio: string[];
  manifestoTitle: string;
  manifestoBody: string;
  midNoteTitle: string;
  midNoteBody: string;
  locationLabel: string;
  coordinates: string;
  coordinateLines: [string, string];
  locationUrl: string;
  addressLines: string[];
  email: string;
  barcodeLabel: string;
  barcodeHref: string;
  heroTags: string[];
  footerTags: string[];
  footerInvite: string;
  footerAside: string;
  navLinks: NavLinkItem[];
  socials: SocialLink[];
  copyright: string;
}

export interface AwardItem {
  id: string;
  title: string;
  count: string;
  category?: string;
}

export interface CaseStudyAwardEntry {
  title: string;
  organization: string;
  year?: string;
}

export type CaseStudyBlock =
  | {
      type: "fullscreen169";
      media: MediaAsset;
      caption?: string;
    }
  | {
      type: "text";
      heading: string;
      paragraphs: string[];
    }
  | {
      type: "imageText";
      media: MediaAsset;
      align?: "left" | "right";
      aspect169?: boolean;
      heading: string;
      paragraphs: string[];
    }
  | {
      type: "split5050";
      left: MediaAsset;
      right: MediaAsset;
    }
  | {
      type: "mobileShowcase";
      screens: MediaAsset[];
      darkSurface?: boolean;
    }
  | {
      type: "awards";
      heading: string;
      awards: CaseStudyAwardEntry[];
    };

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  titleLines: string[];
  client: string;
  role: string;
  services: string[];
  tags: string[];
  year: string;
  summary: string;
  featured: boolean;
  layoutStyle: LayoutStyle;
  primaryMedia: MediaAsset;
  secondaryMedia?: MediaAsset;
  delaySecondary?: number;
  designCredit?: string;
  liveUrl?: string;
  caseStudyBlocks: CaseStudyBlock[];
}

export interface ClientRow {
  id: string;
  name: string;
  category: ClientCategory;
  year: string;
  featured?: boolean;
  tooltipLabel?: string;
  tooltipNote?: string;
  url?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface AboutContentData {
  title: string;
  headerSplit: {
    left: string;
    right: string;
  };
  headerCenterNote: string;
  tags: string[];
  introParagraph: string;
  sinceHeadline: string;
  bodyParagraphs: string[];
  awwwardsHeading: string;
  awwwardsCopy: string;
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  context: string;
  highlight?: string;
  category: "education" | "engineering" | "award" | "community";
}

export interface CertificationItem {
  id: string;
  date: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface ContactQuestionField {
  id: "name" | "email" | "message";
  question: string;
  placeholder: string;
  type: "text" | "email" | "textarea";
}

export interface ContactContentData {
  title: string;
  tags: string[];
  introCopy: string;
  questions: ContactQuestionField[];
  submitLabel: string;
  successMessage: string;
}

/**
 * MEDIA ASSET REPLACEMENT NOTE:
 * Existing verified assets under `public/media/` (`mascot/*`, `projects/*.jpg`,
 * `videos/*.webm`) are mapped across the 6 authentic projects and Cún mascot slots
 * so every route loads cleanly today. Replace `project-01..06`, `wide-01..06`,
 * `project-01..06-detail`, and `videos/project-01/04/06.webm` with Tuan Anh's
 * final screenshots & demos.
 */

export const SITE_CONFIG: SiteConfig = {
  firstName: "DAM LE",
  lastName: "TUAN ANH",
  fullName: "Dam Le Tuan Anh",
  initials: "T.A./",
  roleTitle: "Software Builder & System Thinker",
  tagline:
    "Software Engineering @ FPT University · Web Products, Practical AI & System Thinking",
  heroBio: [
    "I’m Dam Le Tuan Anh — a software engineering student at FPT University Ho Chi Minh City (Class of 2028), building clear web apps, practical AI tools, and software meant to last.",
  ],
  manifestoTitle: "[How I Build]",
  manifestoBody:
    "Anyone can rush a screen that looks fine on Friday while leaving a mess behind the scenes. I prefer building the careful way—planning clear structure first, double-checking every AI step, and keeping software easy to maintain and grow.",
  midNoteTitle: "BeChoVang / Cún",
  midNoteBody:
    "At home since childhood, my nickname has been \"Cún\" (puppy). Like the loyal Vietnamese village dog behind @bechovang, I stay patient and steady through every rebuild.",
  locationLabel: "Ho Chi Minh City",
  coordinates: "/ 10.7770° N // 106.6954° E",
  coordinateLines: ["/ 10.7770° N", "// 106.6954° E"],
  locationUrl: "https://www.google.com/maps/place/Ho+Chi+Minh+City,+Vietnam/",
  addressLines: ["Dam Le Tuan Anh", "Ho Chi Minh City, Vietnam"],
  email: "damletuananh123@gmail.com",
  barcodeLabel: "damletuananh123@gmail.com",
  barcodeHref: "mailto:damletuananh123@gmail.com",
  heroTags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/Ho Chi Minh City",
  ],
  footerTags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/FPT University HCMC",
  ],
  footerInvite:
    "Always glad to connect over software internships, user-friendly web products, and practical AI ideas—in Ho Chi Minh City or anywhere teams build with care.",
  footerAside:
    "After hours: loyal to Manchester United—patient through rebuilds, built for stoppage time.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/damletuananh",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/damletuananh123",
      platform: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:damletuananh123@gmail.com",
      platform: "email",
    },
  ],
  copyright: "© 2026 Dam Le Tuan Anh — Craft & System Thinking",
};

export const HERO_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/tuan-anh-portrait.jpg",
  alt: "Studio portrait of Dam Le Tuan Anh, Software Engineering student at FPT University Ho Chi Minh City",
};

export const PROFILE_PORTRAIT_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/tuan-anh-portrait.jpg",
  alt: "Studio portrait of Dam Le Tuan Anh, Software Engineering student at FPT University Ho Chi Minh City",
};

export const CONTACT_FOOTBALL_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/football-with-friends.jpg",
  alt: "Dam Le Tuan Anh smiling outdoors with friends after playing football",
};

export const ABOUT_BIRD_MEDIA: MediaAsset = PROFILE_PORTRAIT_MEDIA;

export const ABOUT_MASCOT_MEDIA = PROFILE_PORTRAIT_MEDIA;

export const MID_MASCOT_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-mid.jpg",
  alt: "Studio portrait of Cún (Chó Vàng), Tuan Anh's loyal yellow village dog mascot representing @bechovang",
};

export const FOOTER_BIRD_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-footer.jpg",
  alt: "Nocturnal view of Old Trafford under misty floodlights with a classic stitched leather football and crimson-and-white knit scarf by the touchline",
};

export const FOOTER_MASCOT_MEDIA = FOOTER_BIRD_MEDIA;

export const NOT_FOUND_BIRD_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-notfound.png",
  alt: "Museum darkfield macro photograph of an isolated canine skull specimen on pure black background",
};

export const NOT_FOUND_MASCOT_MEDIA = NOT_FOUND_BIRD_MEDIA;

export const AWARDS_ITEMS: AwardItem[] = [
  {
    id: "award-webdev",
    title: "WebDev Adventure · UIT",
    count: "3rd",
    category: "National Track · SmartRoute (05/2026)",
  },
  {
    id: "award-seal",
    title: "SEAL Hackathon · QA Track",
    count: "Top 3",
    category: "3rd Place Website QA · SEAL Underrate (Fall 2025)",
  },
  {
    id: "award-thuduc",
    title: "Thu Duc Youth Informatics",
    count: "2nd",
    category: "City Coding Olympiad · Age 16 (06/2022)",
  },
  {
    id: "award-coursera",
    title: "Coursera Specializations",
    count: "7x",
    category: "HKUST, Michigan, IBM, Duke/UCSD, Sydney",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smartroute",
    slug: "smartroute",
    number: "01",
    title: "SmartRoute",
    titleLines: ["Smart", "Route"],
    client: "WebDev Adventure",
    role: "Core Team Builder · 3rd Place National Track",
    services: ["Interactive City Map", "15–60m Jam Forecasts", "Smart Route Scoring", "Vietnamese AI Chat"],
    tags: ["Live Map", "Traffic AI", "Route Planner", "Vietnamese Chat"],
    year: "2026",
    summary:
      "Predicting Ho Chi Minh City traffic 15, 30, and 60 minutes ahead across nearly 10,000 streets—helping drivers spot bottlenecks early and pick clearer detours.",
    designCredit: "Built with Nguyen Ngoc Phuc & Than Nhat Huy · UIT WebDev Adventure",
    liveUrl: "https://github.com/bechovang/webdev-traffic-AI",
    featured: true,
    layoutStyle: 1,
    primaryMedia: {
      imageSrc: "/media/projects/smartroute-route-forecast-43.jpg",
      alt: "SmartRoute route comparison and +30 min forecast horizon evaluating Hanoi Highway vs Ring Road 2 via Kha Van Can",
    },
    secondaryMedia: {
      imageSrc: "/media/projects/smartroute-qwen-assistant-43.jpg",
      alt: "SmartRoute AI traffic assistant answering questions on Vo Van Ngan congestion and alternative routing via Kha Van Can",
    },
    delaySecondary: 0.35,
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/smartroute-gis-command-169.jpg",
          alt: "SmartRoute Thu Duc live map command center showing road conditions color-coded by traffic flow",
        },
        caption:
          "SmartRoute command center: live Ho Chi Minh City & Thu Duc road conditions, color-coded from clear flow to heavy jams.",
      },
      {
        type: "text",
        heading: "Seeing Gridlock Before It Arrives",
        paragraphs: [
          "Ordinary navigation apps only confess to a traffic jam after your wheels have stopped turning. Built for the WebDev Adventure National Track (UIT – VNU-HCM, 05/2026), SmartRoute asked a more practical question: what will road traffic look like 15, 30, or 60 minutes from now—and which route or departure time will stay clear?",
          "Real-world city data fought back first. Historical Ho Chi Minh City traffic records from 2020–2021 were missing speed figures on over 85% of entries, so a simple first model was only right about 1 in 4 times (24.6%).",
          "Keeping the map smooth was just as tough. Drawing tens of thousands of street lines individually froze the browser, while live traffic data feeds cap free automated lookups at 2,500 check-ins per day.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/smartroute-ablation-43.jpg",
          alt: "SmartRoute test benchmark chart showing prediction accuracy rising from 24.6% baseline to 97.78% as richer road-rhythm signals were added",
        },
        right: {
          imageSrc: "/media/projects/smartroute-features-43.jpg",
          alt: "Chart ranking the strongest signals behind SmartRoute forecasts, led by road speeds, time of day, and recent traffic trends",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/smartroute-route-forecast-43.jpg",
          alt: "SmartRoute route comparison and +30 min forecast horizon evaluating Hanoi Highway vs Ring Road 2 via Kha Van Can to bypass peak congestion",
        },
        align: "left",
        heading: "Timing Your Trip, Not Guessing",
        paragraphs: [
          "We filled missing street speeds with typical local road averages, then taught our forecaster to read daily rush-hour patterns, nearby intersections, and recent traffic changes. Reading recent speed trends alone lifted test accuracy from 43.4% to 95.8%, reaching 97.78% overall (and holding 98.67% on streets the model had never seen before).",
          "Every trip recommendation balances travel duration, current slowdowns, and upcoming jam risk. Looking at VNU to Vo Van Ngan on screen, sliding the forecast to +30 minutes spots heavy slowdown building along Hanoi Highway (+8.5 min delay)—and suggests switching to Ring Road 2 via Kha Van Can to skip stalled traffic lights and save 8 to 10 minutes.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/smartroute-tomtom-incidents-43.jpg",
          alt: "SmartRoute live incident panel tracking bottlenecks across Vo Van Ngan, Cat Lai Port, and Hanoi Highway with speed drop percentages",
        },
        right: {
          imageSrc: "/media/projects/smartroute-qwen-assistant-43.jpg",
          alt: "SmartRoute AI traffic assistant answering plain-language questions about Vo Van Ngan congestion and proposing clear detours",
        },
      },
      {
        type: "text",
        heading: "Live Updates Without the Clutter",
        paragraphs: [
          "All 9,841 tracked city corridors glide smoothly on one live map layer. In 11/2026, I rebuilt the webdev-traffic-AI repository into a unified Thu Duc traffic monitor: a smart 15-minute update schedule checks live bottlenecks—capturing real slowdowns averaging -38.5% and reaching -67% along Vo Van Ngan—while spending just 960 updates a day under the 2,500 daily free ceiling.",
          "Instead of forcing drivers to squint at crowded charts on the move, an AI chat helper handles everyday Vietnamese questions—such as asking whether Vo Van Ngan will jam in 30 minutes—and places a one-tap detour straight onto the map. The project earned 3rd Place on the National Track alongside a student paper.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-smartroute-map.jpg",
            alt: "SmartRoute mobile map view displaying the Thu Duc street network color-coded by traffic speed",
          },
          {
            imageSrc: "/media/projects/mobile-smartroute-nav.jpg",
            alt: "SmartRoute mobile route planner comparing VNU to Vo Van Ngan options with a +30 min forecast slider",
          },
          {
            imageSrc: "/media/projects/mobile-smartroute-ai.jpg",
            alt: "SmartRoute mobile AI chat assistant giving simple congestion forecasts and alternative routes",
          },
        ],
      },
      {
        type: "awards",
        heading: "Competition Recognition",
        awards: [
          {
            title: "3rd Place · National Track",
            organization: "WebDev Adventure (UIT - VNU-HCM)",
            year: "05/2026",
          },
        ],
      },
    ],
  },
  {
    id: "seal-underrate",
    slug: "seal-underrate",
    number: "02",
    title: "SEAL Underrate",
    titleLines: ["SEAL", "Underrate"],
    client: "SEAL Hackathon",
    role: "Ideation, Design & Frontend Lead",
    services: ["Automated Website Checks", "Document-Only AI Chat", "Factory Sensor Alerts", "Human Safety Guardrails"],
    tags: ["Auto QA", "Safe AI", "Factory Sensors", "3x Hackathon"],
    year: "2025–2026",
    summary:
      "Three consecutive 48-hour FPTU SEAL Hackathons: Top 3 for visual website testing, document-locked company Q&A, and safety-checked factory monitoring.",
    designCredit: "Team UNDERATE · Fall '25 Top 3 -> Spring '26 RAG -> Summer '26 Track C",
    liveUrl: "https://github.com/bechovang/SEAL-Underrate",
    featured: true,
    layoutStyle: 2,
    primaryMedia: {
      imageSrc: "/media/projects/project-02.jpg",
      alt: "Team Underrate pitching on stage with Dam Le Tuan Anh presenting at the FPT University SEAL Hackathon",
    },
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-02.jpg",
          alt: "Packed student atrium and judges watching presentations at the FPT University SEAL Hackathon",
        },
        caption:
          "Three straight FPTU SEAL seasons—from automated visual website checking (11/2025) to factory alert assistants with strict human safety locks (08/2026).",
      },
      {
        type: "text",
        heading: "Three Seasons, Three Real-World Failures",
        paragraphs: [
          "Hosted across Fall 2025, Spring 2026, and Summer 2026 by FPT University HCMC's Software Engineering Department and Student Affairs Office (CTSV), SEAL gives student teams 48 hours to fix messy problems where software quietly goes wrong. Our team, UNDERATE, competed in all three consecutive seasons.",
          "Season 1 tackled website quality checks. Inspecting every page layout by hand across laptops, tablets, and phones takes hours—yet pasting raw website code into an AI makes it hallucinate fake visual bugs because it never actually sees the rendered screen.",
          "By Season 3, the stakes turned physical on factory floors. Real sensor readings drift over time, alerts arrive out of order, and faulty gauges can imitate breakdowns—while letting an autonomous AI flip industrial controls without oversight could damage real equipment.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-02.jpg",
          alt: "Team Underrate pitching on stage with Dam Le Tuan Anh presenting at the FPT University SEAL Hackathon",
        },
        right: {
          imageSrc: "/media/projects/seal-twin-telemetry-43.jpg",
          alt: "SEAL digital factory dashboard showing live motor, line, conveyor, and press readings plus multi-agent alerts",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-02-detail.jpg",
          alt: "Teammates collaborating around a laptop during a SEAL Hackathon build sprint at FPT University",
        },
        align: "right",
        heading: "Evidence First, Human Control Always",
        paragraphs: [
          "For Fall 2025 (3rd Place / Top 3 in Website QA), we built SEAL Underrate so the AI never reviews blind: automated browsers open real desktop, tablet, and phone views, capture screenshots, and measure load health before specialized reviewers combine visual proof with page structure into a clean, trustworthy bug checklist.",
          "Spring 2026 narrowed our focus to an internal employee chatbot strictly locked to verified company documents so it never invents policies. In Summer 2026, our factory monitor tracked live temperature, smoke, vibration, and pressure across six devices: AI recommends fixes and drafts work orders, while hard safety rules and human sign-off guard every machine switch.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/seal-twin-trace-43.jpg",
          alt: "Step-by-step AI audit log showing sensor observation, safety limit checks, and verified workorder creation",
        },
        right: {
          imageSrc: "/media/projects/seal-safety-ops-43.jpg",
          alt: "SEAL human approval gate displaying verified maintenance work order WO-1001 and learned troubleshooting notes",
        },
      },
      {
        type: "text",
        heading: "Lessons Carried Beyond Trophies",
        paragraphs: [
          "Fall 2025 opened with 3rd Place (Top 3 Finalist) on 01–02/11/2025. Summer 2026 delivered both a factory safety engine verified by 64 automated tests—including five replaying real industrial cyber-attack records—and an interactive browser simulator where operators can test equipment faults live.",
          "Spring and Summer didn't win stage trophies. Still, completing all three consecutive seasons earned official organizer recognition at Summer 2026—a quieter milestone proving persistence teaches more than any single medal.",
          "Those habits—check real visual proof, lock AI inside verified facts, and let software advise while strict code and humans decide—shaped everything I built afterward, from mentoring ChiChan to StorageHub's payment safeguards.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-01-a.jpg",
            alt: "Official Fall 2025 SEAL Hackathon Third Prize award graphic featuring Team Underrate",
          },
          {
            imageSrc: "/media/projects/mobile-01-b.jpg",
            alt: "Spring 2026 SEAL Hackathon event poster focused on Mastering Domain-Specific AI RAG Systems",
          },
          {
            imageSrc: "/media/projects/mobile-01-c.jpg",
            alt: "Judge and speaker addressing competitors on stage during Summer 2026 SEAL Hackathon for AI-Driven Smart Operations",
          },
        ],
      },
      {
        type: "awards",
        heading: "Hackathon Recognition",
        awards: [
          {
            title: "3rd Place (Top 3) · Agile QA Track (Team UNDERATE)",
            organization: "SEAL · FPTU HCMC",
            year: "11/2025",
          },
          {
            title: "Three-Season Consecutive Honor (Fall '25 – Summer '26)",
            organization: "SEAL · SE & CTSV",
            year: "08/2026",
          },
        ],
      },
    ],
  },
  {
    id: "trao-em-sac-ha",
    slug: "trao-em-sac-ha",
    number: "03",
    title: "Trao Em Sac Ha",
    titleLines: ["Trao Em", "Sac Ha"],
    client: "Bright Summer",
    role: "Interactive AI Builder & Volunteer",
    services: ["Animated Quiz Host", "Team Camera Race", "Offline-Ready Voice", "Child-Safe AI Hints"],
    tags: ["Kids Games", "Voice & Camera", "Charity Event", "Offline Ready"],
    year: "2026",
    summary:
      "Interactive AI screen games built with F-Code × SiTiGroup volunteers for children in Thu Duc (08/2026)—a friendly riddle host and a live camera scavenger race.",
    featured: true,
    layoutStyle: 3,
    designCredit: "F-Code × SiTiGroup Volunteers · 26a Street 13, Thu Duc",
    liveUrl: "https://github.com/bechovang/fcode-siti-AI",
    primaryMedia: {
      imageSrc: "/media/projects/project-03.jpg",
      alt: "Children smiling with colorful handmade paper flower crafts during Lưu Giữ Sắc Hạ at Binh Tho Center, Thu Duc",
    },
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-03.jpg",
          alt: "F-Code × SiTiGroup volunteers receiving the Recap Gala appreciation certificate at Binh Tho Center",
        },
        caption:
          "Summer charity gala at Binh Tho Center: F-Code × SiTiGroup volunteers alongside interactive voice and camera games for local kids.",
      },
      {
        type: "text",
        heading: "When Kids Play Directly With the Screen",
        paragraphs: [
          "Across August 3–12, 2026—every Monday and Wednesday at Binh Tho Center, 26a Street 13, Thu Duc—SiTiGroup's Lớp Học Tình Thương Summer 2026: Trao Em Sắc Hạ grew from fundraising and hands-on crafts into a cheerful closing gala. Through F-Code, I built interactive AI screen games so the children could experience technology firsthand.",
          "One stage rule shaped every choice: no host or volunteer could referee in the middle. Children spoke and showed everyday objects directly to the screen. In a noisy hall full of excited kids, voice recognition easily mishears Vietnamese accents, replies needed warm and polite \"dạ/thưa\" phrasing, and any pause longer than two seconds broke their focus.",
          "Venue Wi-Fi could also drop mid-game, so the games had to stay patient, cheerful, and dependable even offline.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-03.jpg",
          alt: "Children smiling with colorful handmade paper flower crafts during Lưu Giữ Sắc Hạ at Binh Tho Center, Thu Duc",
        },
        right: {
          imageSrc: "/media/projects/siti-koon-stage-43.jpg",
          alt: "KOON interactive web stage displaying five unlocked rainbow arches, a Vietnamese riddle prompt, and kid answer bar",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-03-detail.jpg",
          alt: "Hands-on paper flower craft and creative joy with children at Lớp Học Tình Thương Summer 2026",
        },
        align: "left",
        aspect169: true,
        heading: "Fair Answers, Spoiler-Free Encouragement",
        paragraphs: [
          "In KOON, an animated fox guides kids along a seven-riddle rainbow trail. Spoken guesses are cleaned carefully so natural phrasing works without sloppy accidents—preventing a wild guess like \"chicken\" from passing as \"lion.\" Correct hits play instant offline voice replies; close guesses earn polite AI hints that keep the answer secret.",
          "In Tìm Nắng, two to six student teams dash to find mystery items and hold them to a webcam, scoring points by finish order while a main screen calls out each team in turn.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/siti-timnang-master-43.jpg",
          alt: "Tìm Nắng main scoreboard tracking live scores and finish medals across four student teams",
        },
        right: {
          imageSrc: "/media/projects/siti-timnang-station-43.jpg",
          alt: "Tìm Nắng team camera station recognizing a green bottle and awarding finish points",
        },
      },
      {
        type: "text",
        heading: "What Truly Mattered on Stage",
        paragraphs: [
          "Both games ran side by side during the gala: KOON paused smoothly between story beats so the hall could cheer together, while Tìm Nắng ran six rapid scavenger rounds with spoken standings for two to six competing teams.",
          "Answers lock briefly while grading so excited shouts never pile up, pre-saved voice clips keep playing if hall internet flickers, and simple backstage rescue buttons (accept, skip, replay) ensure an organizer can fix any camera glitch without pausing the fun.",
          "Strip away all technical details, and the real test happened right in front of the stage: kids crowding around the laptops, laughing at KOON's riddles, and asking for another round—sparks of curiosity we built for.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: false,
        screens: [
          {
            imageSrc: "/media/projects/mobile-siti-a.jpg",
            alt: "KOON mobile screen showing the glowing five-band rainbow, fox host, and Vietnamese answer bar",
          },
          {
            imageSrc: "/media/projects/mobile-siti-b.jpg",
            alt: "Tìm Nắng mobile main scoreboard tracking team rankings and simple stage controls",
          },
          {
            imageSrc: "/media/projects/mobile-siti-c.jpg",
            alt: "Tìm Nắng mobile team camera screen spotting a target object and confirming points",
          },
        ],
      },
      {
        type: "awards",
        heading: "Field Milestones",
        awards: [
          {
            title: "Appreciation Certificate · Gala LHTT Summer 2026",
            organization: "F-Code × SiTiGroup",
            year: "08/2026",
          },
          {
            title: "Autonomous Gala Stage · KOON & Tìm Nắng",
            organization: "Binh Tho Center",
            year: "08/2026",
          },
        ],
      },
    ],
  },
  {
    id: "chichan-platform",
    slug: "chichan-platform",
    number: "04",
    title: "ChiChan Platform",
    titleLines: ["ChiChan", "Platform"],
    client: "Youth Health EdTech",
    role: "System Architect & Student Mentor",
    services: ["Youth Health Platform", "Trusted Guideline Chat", "5 Roleplay Practice Rooms", "Student Mentorship"],
    tags: ["Youth Health", "Online Safety", "Safe AI", "Tech Mentor"],
    year: "2026",
    liveUrl: "https://github.com/damletuananh/chichan_platform",
    summary:
      "Mentoring Giong Ong To High School students on a youth health & online-safety platform—keeping empathetic AI characters grounded in verified facts.",
    featured: true,
    layoutStyle: 4,
    primaryMedia: {
      imageSrc: "/media/projects/project-04.jpg",
      videoSrc: "/media/videos/project-04.webm",
      alt: "Sculpted matte amber glass vessels standing beside calm cream archival books on sunlit travertine stone, a quiet metaphor for ChiChan empathetic youth guidance",
    },
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-04.jpg",
          videoSrc: "/media/videos/project-04.webm",
          alt: "Sunlit travertine sanctuary bathed in slatted daylight with archival volumes and twin matte vessels along a stone bench, evoking ChiChan confidential youth health space",
        },
        caption:
          "Lessons, quizzes, anonymous Q&A, and five empathetic practice rooms live at chichan.vercel.app.",
      },
      {
        type: "text",
        heading: "Questions Teenagers Struggle to Ask Aloud",
        paragraphs: [
          "From January to October 2026, I mentored student researchers at Giong Ong To High School as they built ChiChan for a national youth science showcase. Teenagers carry urgent questions about growing up, personal boundaries, and online scams or pressure—things too hard to ask parents, yet search engines serve messy clutter and generic chatbots can invent harmful advice.",
          "The students envisioned a safe four-part learning space: courses, mastery quizzes, an anonymous forum, and five realistic practice chat rooms. Launching it on budget cloud servers quickly hit everyday traffic walls: long chats tied up shared connections, groups of classmates registering together briefly stalled logins, and slow file exports weighed pages down.",
          "Every obstacle became a mentoring lesson—fixing root causes calmly instead of slapping quick patches on top.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-04.jpg",
          alt: "Sculpted matte amber glass vessels beside calm archival books on sunlit travertine stone, evoking ChiChan empathetic youth guidance",
        },
        right: {
          imageSrc: "/media/projects/chichan-landing-43.jpg",
          alt: "ChiChan Education landing interface built for Giong Ong To High School students, parents, and counselors",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-04-detail.jpg",
          alt: "Ascending stepped layers of translucent parchment framed by cut amber blocks on warm travertine stone, symbolizing ChiChan structured safety guidelines",
        },
        align: "right",
        heading: "Trusted Guardrails Without Blocking Real Cries",
        paragraphs: [
          "Rather than guessing from open memory, every AI conversation first looks up verified health and safety guidelines before replying. Server connections stay brief so multiple students can practice simultaneously on budget hosting without freezes, while replies appear smoothly word by word.",
          "Community moderation catches disguised slang, odd spacing, and look-alike spellings across dozens of harmful patterns—yet carefully protects critical warning words like \"dụ dỗ\" (luring) so a teenager seeking urgent help is never censored.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/chichan-roleplay-43.jpg",
          alt: "ChiChan interactive AI roleplay room with Hoàng Nam practicing online boundary safety and score progression",
        },
        right: {
          imageSrc: "/media/projects/chichan-forum-43.jpg",
          alt: "ChiChan moderated anonymous community forum screen allowing students to raise questions safely",
        },
      },
      {
        type: "text",
        heading: "A Platform Judges Could Trust",
        paragraphs: [
          "ChiChan now runs smoothly at chichan.vercel.app with structured quiz pacing (three attempts, a 15-minute cooldown, an 80% pass mark) and nimble pages that load heavy certificate PDFs only when a student taps export.",
          "Five distinct AI companions give delicate topics a warm human face: Hoàng Nam on online stranger safety, Tuấn Anh on online blackmail (referencing Vietnam's Penal Code Article 170 and National Child Protection Helpline 111), Dr. Minh Trang on adolescent health, Bảo Khang on parent-teen dialogue, and Linh Chi on body-shaming support.",
          "For me as their mentor, the true reward was watching high schoolers apply safety-first habits distilled from my earlier SEAL hackathons—where every AI answer traces back to verified facts, and every choice can be explained clearly to national judges.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-chichan-a.jpg",
            alt: "ChiChan mobile stack pairing the Giong Ong To High School welcome screen and learning catalog",
          },
          {
            imageSrc: "/media/projects/mobile-chichan-b.jpg",
            alt: "ChiChan mobile plate featuring Dr. Minh Trang counselor character above a live safety dialogue",
          },
          {
            imageSrc: "/media/projects/mobile-chichan-c.jpg",
            alt: "ChiChan mobile character pair featuring Linh Chi and Bảo Khang roleplay guides",
          },
        ],
      },
      {
        type: "awards",
        heading: "Research & Production",
        awards: [
          {
            title: "National Student Research Showcase Mentor",
            organization: "Giong Ong To HS",
            year: "2026",
          },
          {
            title: "Full-Stack Youth Safety Platform Live",
            organization: "chichan.vercel.app",
            year: "2026",
          },
        ],
      },
    ],
  },
  {
    id: "self-storage-platform",
    slug: "self-storage-platform",
    number: "05",
    title: "Self-Storage Platform",
    titleLines: ["Self-Storage", "Platform"],
    client: "Full-Stack Logistics",
    role: "Frontend Lead & Flow Design",
    services: ["3D Warehouse Explorer", "Fair QR Deposit Booking", "29-Screen Booking & Ops", "Staff Handover Rules"],
    tags: ["3D Locker Map", "QR Payments", "Booking Rules", "Team Lead"],
    year: "2026",
    designCredit: "StorageHub (CargoDepot mirror) w/ An, Phuc, Nhat Huy & Phu",
    liveUrl: "https://github.com/damletuananh/CargoDepot",
    summary:
      "StorageHub (CargoDepot): a 5-role, 29-screen self-storage web platform with a 3D unit explorer, conflict-free QR payments, and built-in staff checklists.",
    featured: true,
    layoutStyle: 5,
    primaryMedia: {
      imageSrc: "/media/projects/project-05.jpg",
      alt: "Modular brushed-steel louver storage compartments and travertine structural piers striped with daylight, an architectural study for Self-Storage Platform unit discovery and allocation",
    },
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-05.jpg",
          alt: "Daylight architectural pavilion framing folded brushed-steel panels and sculpted travertine arches inside a sunlit gallery, reflecting Self-Storage Platform bay logistics",
        },
        caption:
          "StorageHub (CargoDepot): interactive 3D warehouse unit selection paired with conflict-free bookings and staff operations.",
      },
      {
        type: "text",
        heading: "When Computer Screens Drift From Shelves",
        paragraphs: [
          "What started as a class UI design proposal grew in September 2026 into StorageHub—mirrored as CargoDepot—a five-role, 29-screen platform for booking and operating self-storage warehouses. Storage businesses run into trouble whenever software drifts from physical reality: two customers pay deposits for the same unit seconds apart, staff accidentally mark a task Done before collecting rent or signatures, or stale holds leave rooms empty.",
          "Quick shortcuts make things worse. Locking a locker the second someone clicks lets casual browsers tie up inventory, while scattered logins or public file links risk exposing private signed rental contracts.",
          "Shoppers, depot staff, and bank confirmations all needed to stay synced to one shared source of truth.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-05.jpg",
          alt: "Modular brushed-steel louver storage compartments and travertine piers striped with daylight for Self-Storage Platform",
        },
        right: {
          imageSrc: "/media/projects/storagehub-facilities-43.jpg",
          alt: "StorageHub multi-branch directory showing available facilities, pricing plans, and capacity status",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-05-detail.jpg",
          alt: "Twilight geometric concrete warehouse vaults lit by warm amber recessed slits, reflecting StorageHub reliable storage accounting",
        },
        align: "left",
        heading: "Fair Bookings First, Exact Balances Always",
        paragraphs: [
          "Every booking screen follows one shared blueprint and tracks Vietnamese Dong payments cleanly without rounding slips. Clicking a storage locker never hoards it unfairly: only confirmed PayOS bank transfers reserve a bay. If two buyers pay moments apart, the first settled transfer locks the unit and draft contract while the second buyer automatically gets an instant refund ticket.",
          "Overdue reminders, expired arrivals, and late fees update cleanly on check rather than waiting on slow nightly jobs. Shoppers browse an interactive two-floor 3D warehouse map to pick exact units visually.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/storagehub-sizes-43.jpg",
          alt: "StorageHub unit size catalog from 1.5 m² lockers to 16.0 m² commercial bays with clear floor diagrams",
        },
        right: {
          imageSrc: "/media/projects/storagehub-kanban-43.jpg",
          alt: "StorageHub staff task board guiding check-in, checkout, cleaning, and required completion checks",
        },
      },
      {
        type: "text",
        heading: "Guardrails the Depot Team Can Trust",
        paragraphs: [
          "Operating rules now live inside the software instead of relying on staff memory. Dragging a move-in or move-out card to Done on the operations board automatically bounces it back with a helpful notice whenever rent hasn't been collected, a contract isn't signed, or final inspection is incomplete.",
          "Door access codes stay hidden until payment and check-in finish, abandoned extensions clear cleanly, and vacated units trigger mandatory cleaning before re-opening to new renters—enforcing a real 5,000 ₫ minimum deposit that clears bank transfer thresholds safely.",
          "Leading frontend development alongside An, Phuc, Nhat Huy, and Phu, I contributed nineteen updates across 3D unit picking, staff shift scheduling, branch switching, and role-based task boards—keeping the interface faithful to the warehouse floor.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-storage-a.jpg",
            alt: "StorageHub Step 01 card featuring the interactive 3D warehouse floorplan unit picker",
          },
          {
            imageSrc: "/media/projects/mobile-storage-b.jpg",
            alt: "StorageHub Step 02 card highlighting QR deposit confirmation and contract reservation",
          },
          {
            imageSrc: "/media/projects/mobile-storage-c.jpg",
            alt: "StorageHub Step 03 card showing secure access code release at warehouse check-in",
          },
        ],
      },
      {
        type: "awards",
        heading: "Project Scope",
        awards: [
          {
            title: "Frontend Lead · 19 Updates Across 29 Screens",
            organization: "StorageHub",
            year: "09/2026",
          },
          {
            title: "Conflict-Free QR Deposits & Staff Checklists",
            organization: "CargoDepot",
            year: "2026",
          },
        ],
      },
    ],
  },
  {
    id: "undoredo-canvas",
    slug: "undoredo-canvas",
    number: "06",
    title: "UndoRedo Canvas",
    titleLines: ["UndoRedo", "Canvas"],
    client: "Open Source Engine",
    role: "Creator & Systems Builder",
    services: ["Interactive Drawing Board", "50-Step Undo & Redo", "Smart Click Filtering", "Refresh-Safe Progress"],
    tags: ["Drawing Board", "Ctrl+Z History", "Clean State", "Java & Web"],
    year: "2025",
    liveUrl: "https://github.com/damletuananh/UndoRedo-Canvas",
    summary:
      "A live web drawing board built to make Ctrl+Z Undo and Ctrl+Y Redo effortless—filtering accidental clicks, clearing stale Redo paths, and surviving page refreshes.",
    featured: true,
    layoutStyle: 6,
    primaryMedia: {
      imageSrc: "/media/projects/project-06.jpg",
      alt: "Sweeping midnight-indigo and amber ink brushstrokes on textured cotton rag paper beside stacked dark-blue and amber discs, an editorial metaphor for UndoRedo Canvas",
    },
    secondaryMedia: {
      imageSrc: "/media/projects/project-06-detail.jpg",
      videoSrc: "/media/videos/project-06.webm",
      alt: "Dual parallel vertical stacks of smooth dark-blue and amber pigment stones aligned on travertine beside cotton rag paper, symbolizing clean step-by-step Undo and Redo history",
    },
    delaySecondary: 0.35,
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-06.jpg",
          videoSrc: "/media/videos/project-06.webm",
          alt: "Overhead studio worktable pairing indigo and amber ink brushstrokes with parallel stacks of dark-blue and amber stones representing clean Undo and Redo history",
        },
        caption:
          "An interactive web drawing board whose Ctrl+Z Undo and Ctrl+Y Redo history stays accurate even after a page refresh.",
      },
      {
        type: "text",
        heading: "Making Everyday Undo Dependable, Not Mysterious",
        paragraphs: [
          "Everyone expects Ctrl+Z and Ctrl+Y to work effortlessly in design apps—until you have to build them yourself. In school data-structure lessons, step-by-step history usually hides inside plain black console text. So I built a real visual drawing board where users add squares and circles, drag them around, and watch how Undo behaves in action.",
          "Real clicking uncovered three sneaky bugs right away. Tangled Redo branches: after undoing a move and starting a new edit, outdated \"Redo\" steps still lingered around to surprise users. Endless growth: keeping unlimited history quietly slows down the server. Empty-click noise: clicking a shape without dragging it clogged the Undo button with wasted zero-distance moves.",
          "Each flaw felt minor alone, yet together they broke every editor's basic promise: that Undo takes you back exactly one real action.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-06.jpg",
          alt: "Overhead studio sheet of indigo and amber ink brushstrokes beside stacked history discs",
        },
        right: {
          imageSrc: "/media/projects/undoredo-ui-main-43.jpg",
          alt: "UndoRedo Canvas web workspace displaying clean toolbar controls and four interactive shapes",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-06-detail.jpg",
          alt: "Dual parallel stacks of dark-blue and amber stones illustrating balanced Undo and Redo histories",
        },
        align: "right",
        heading: "Lightweight Changes, Safe Through Refreshes",
        paragraphs: [
          "Rather than saving heavy full copies of the board after every nudge, each action tracks only what changed—such as adding a shape or storing its start and end position. History stays neatly bounded at 50 steps: any fresh edit clears outdated Redo paths immediately, and the oldest step drops away smoothly once the limit is reached.",
          "Because your active history lives safely in your server session, refreshing the browser page won't wipe out your drawing or Undo steps. On screen, dragging feels instant while only recording a move if the pointer travels more than a pixel.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/undoredo-ui-move-43.jpg",
          alt: "Moving a shape smoothly across the UndoRedo Canvas board after releasing a drag",
        },
        right: {
          imageSrc: "/media/projects/undoredo-ui-undo-43.jpg",
          alt: "Pressing Ctrl+Z on UndoRedo Canvas cleanly restoring the shape to its earlier position",
        },
      },
      {
        type: "text",
        heading: "Compact Code, Zero Surprises",
        paragraphs: [
          "The entire engine stays intentionally compact—just six clean Java files paired with familiar browser keyboard shortcuts (Ctrl+Z and Ctrl+Y) to deliver dependable Add, Move, Undo, Redo, and Reset controls.",
          "Keeping performance claims honest matters: recording, undoing, and trimming steps stay instantaneous regardless of length, while looking up a shape scans a compact list suited for a focused single board—simple, fast, and never over-engineered.",
          "Keeping the scope tight—clear shapes and reversible moves—made every rule visible. It cemented a belief I still build by today: calm, predictable user experiences begin with disciplined state handling underneath.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-undoredo-a.jpg",
            alt: "UndoRedo Canvas mobile view showing initial square and circle placement",
          },
          {
            imageSrc: "/media/projects/mobile-undoredo-b.jpg",
            alt: "UndoRedo Canvas mobile view after dragging shapes and saving history steps",
          },
          {
            imageSrc: "/media/projects/mobile-undoredo-c.jpg",
            alt: "UndoRedo Canvas mobile view after pressing Ctrl+Z to step back cleanly",
          },
        ],
      },
      {
        type: "awards",
        heading: "Key Highlights",
        awards: [
          {
            title: "50-Step Smart Undo & Redo History",
            organization: "FPTU Data Structures",
            year: "2025",
          },
          {
            title: "Refresh-Safe Web Drawing Workspace",
            organization: "UndoRedo-Canvas",
            year: "2025",
          },
        ],
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const REGULAR_WORK_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}

export const CLIENTS: ClientRow[] = [
  {
    id: "m-webdev",
    name: "WebDev Adventure · 3rd Place",
    category: "3d",
    year: "05/2026",
    featured: true,
    tooltipLabel: "National Track · UIT VNU-HCM",
    tooltipNote:
      "3rd Place for SmartRoute—predicting Ho Chi Minh City traffic 15–60m early across nearly 10,000 roads at ~98% accuracy, rebuilt live in 11/2026.",
    url: "https://github.com/bechovang/webdev-traffic-AI",
  },
  {
    id: "m-seal",
    name: "SEAL Hackathon · 3-Term Streak",
    category: "brand",
    year: "2025–2026",
    featured: true,
    tooltipLabel: "QA Podium -> Docs Chat -> IoT Safety",
    tooltipNote:
      "Fall 2025 Top 3 for automated visual website checks, Spring 2026 document-only company Q&A, and Summer 2026 safety-guarded factory alert assistants.",
    url: "https://github.com/bechovang/SEAL-Underrate",
  },
  {
    id: "m-fptu",
    name: "FPT University HCMC · SE",
    category: "web",
    year: "2024–2028",
    featured: true,
    tooltipLabel: "B.Eng. Software Engineering",
    tooltipNote:
      "Fast-paced 3-semester-per-year Software Engineering degree in Ho Chi Minh City (09/2024 – 12/2028 expected).",
  },
  {
    id: "m-fcode",
    name: "F-Code Tech Club",
    category: "web",
    year: "2024–Now",
    featured: true,
    tooltipLabel: "12-Year Student Engineering Club",
    tooltipNote:
      "Product builder, peer learner, and Bright Summer volunteer inside FPT University's oldest student tech club.",
  },
  {
    id: "m-brightsummer",
    name: "Bright Summer · AI Playroom",
    category: "motion",
    year: "08/2026",
    featured: true,
    tooltipLabel: "03–12/08/2026 · Mon & Wed, Thu Duc",
    tooltipNote:
      "3-phase F-Code × SiTiGroup volunteer campaign at Binh Tho Center (26a Street 13), closing with KOON, an interactive fox host, and Tìm Nắng, a team camera game.",
    url: "https://github.com/bechovang/fcode-siti-AI",
  },
  {
    id: "m-chichan",
    name: "ChiChan · Tech Mentor",
    category: "3d",
    year: "2026",
    featured: true,
    tooltipLabel: "National Research Mentorship",
    tooltipNote:
      "Mentored Giong Ong To High School researchers on a youth health & online-safety platform pairing verified guidelines with caring AI roleplay guides.",
    url: "https://github.com/damletuananh/chichan_platform",
  },
  {
    id: "m-umich",
    name: "Univ. of Michigan · UX Research",
    category: "brand",
    year: "10/2026",
    tooltipLabel: "Coursera Specializations (x2)",
    tooltipNote:
      "User Experience Research & Design (10/2026) and Web Design for Everybody (09/2025).",
  },
  {
    id: "m-hkust",
    name: "HKUST · Software Engineering",
    category: "web",
    year: "07/2026",
    tooltipLabel: "Coursera Specialization",
    tooltipNote:
      "Software Engineering Specialization from The Hong Kong University of Science and Technology.",
  },
  {
    id: "m-ibm",
    name: "IBM · Generative AI",
    category: "3d",
    year: "06/2026",
    tooltipLabel: "Coursera Specializations (x2)",
    tooltipNote:
      "Generative AI Fundamentals (06/2026) and Generative AI for Executives & Business Leaders (05/2026).",
  },
  {
    id: "m-duke",
    name: "Duke & UCSD · OOP Java",
    category: "web",
    year: "01/2026",
    tooltipLabel: "Coursera Specialization",
    tooltipNote:
      "Object Oriented Programming in Java Specialization from Duke University & UC San Diego.",
  },
  {
    id: "m-thuduc",
    name: "Thu Duc Youth Coding · 2nd Prize",
    category: "brand",
    year: "06/2022",
    featured: true,
    tooltipLabel: "Age 16 · District Olympiad",
    tooltipNote:
      "2nd Prize at the Thu Duc City Youth Informatics Olympiad representing newly established Duong Van Thi High School.",
  },
  {
    id: "m-stem",
    name: "High School STEM Co-Founder",
    category: "motion",
    year: "2022–2023",
    tooltipLabel: "Grades 10–11 · Over 1 Year",
    tooltipNote:
      "Entrusted by my IT teacher to co-found Duong Van Thi High School's very first STEM/STEAM club, coaching city robotics & self-driving car teams.",
  },
  {
    id: "m-community",
    name: "Temple Kitchen & Mobile Militia",
    category: "brand",
    year: "2022–Now",
    tooltipLabel: "Grounded Away From Screens",
    tooltipNote:
      "Helping cook free community temple meals on lunar full moons & holidays (2022–Now) alongside neighborhood mobile militia patrols (04/2025–Now).",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-frontend",
    number: "01",
    title: "Web Apps & Interactive Maps",
    description:
      "Clean, responsive websites and visual tools built so everyday visitors immediately understand what they are looking at—smooth on both desktop and phone.",
    items: [
      "Web & Mobile Interfaces",
      "Interactive Maps & 3D Views",
      "Smooth Motion & Clarity",
      "Fast, Lightweight Pages",
    ],
  },
  {
    id: "srv-backend",
    number: "02",
    title: "Reliable Booking & Data Flow",
    description:
      "Well-organized databases, payment checks, and clear rules behind the scenes so bookings, accounts, and live status updates stay accurate without breaking.",
    items: [
      "Clean Project Structure",
      "Conflict-Free QR Payments",
      "Live Real-Time Updates",
      "Easy-to-Maintain Code",
    ],
  },
  {
    id: "srv-ai",
    number: "03",
    title: "Practical, Document-Safe AI",
    description:
      "Helpful AI assistants kept grounded inside verified documents and human safety limits—predicting jams, answering clearly, or running near $0 API cost.",
    items: [
      "Verified-Document Chatbots",
      "Traffic & Trend Forecasting",
      "Human-in-the-Loop Safety",
      "Zero-Waste AI Workflows",
    ],
  },
  {
    id: "srv-qa",
    number: "04",
    title: "Quality Checks & Mentorship",
    description:
      "Automated visual checks across real device screens before launch, plus patient technical mentoring that helps younger students ship projects they trust.",
    items: [
      "Cross-Screen Visual Testing",
      "Predictable Error Handling",
      "Student Project Mentorship",
      "Community Tech Workshops",
    ],
  },
];

export const ABOUT_CONTENT: AboutContentData = {
  title: "About",
  headerSplit: { left: "TUAN", right: "ANH" },
  headerCenterNote:
    "Software Engineering student at FPT University HCMC — building clear web products, practical AI & software meant to last.",
  tags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/Ho Chi Minh City",
  ],
  introParagraph:
    "Born in June 2006—the Year of the Dog—Dam Le Tuan Anh carries his childhood nickname \"Cún\" and the Vietnamese grass dog emblem into Software Engineering at FPT University Ho Chi Minh City (09/2024 – 12/2028), building clear, dependable software with quiet care.",
  sinceHeadline:
    "From copying webpages after lockdown to System Thinking—good software puts clarity ahead of speed.",
  bodyParagraphs: [
    "At home my parents called me \"Cún,\" and family and teachers alike knew the same steady traits: respectful, polite, quick-witted, and eager to learn. Entering Duong Van Thi High School's third cohort in Thu Duc City right after COVID-19 reopened classes in 2022, curiosity kept me teaching myself basic web building—opening HTML, CSS, JavaScript, React, Tailwind, and Bootstrap templates to copy, tweak, and see how screens came alive. By June 2022, at sixteen, winning 2nd Prize at the Thu Duc City Youth Informatics Olympiad gave that visual curiosity solid algorithmic roots.",
    "Seeing potential in a few of us, our IT teacher trusted us to co-found the school's very first STEM/STEAM club (2021–2023), coaching classmates into city robotics and self-driving car contests for over a year to build achievements for a young campus. Then Grade 12 forced a tough, practical choice. As much as I loved programming, Informatics did not count toward major university admissions at the time—so I left the Informatics squad for the Chemistry Olympiad team, prioritizing the long road ahead over what felt comfortable.",
    "Arriving at FPT University Ho Chi Minh City in September 2024—on a fast-moving three-term-a-year calendar and inside F-Code, the school's twelve-year-old tech club—dropped me straight into the first wave of ChatGPT and Cursor. Instead of blindly accepting quick answers, I made a habit of letting AI attempt even small bugs I already knew how to fix, studying its step-by-step reasoning until I spotted where it tripped and learned how to run useful AI workflows often for $0.",
    "That discipline carried our team, UNDERATE, through three consecutive seasons of FPTU's SEAL Hackathon (hosted by the SE Department & CTSV). In Fall 2025 (01–02/11/2025), we won 3rd Place (Top 3) for automating visual website checks across real screens so AI never guesses blind. Spring 2026 (11–12/04/2026) narrowed focus to an internal company chatbot strictly locked to verified company documents; Summer 2026 (15–16/08/2026) connected factory sensor readings over live links so AI alerts advise fixes while hard safety rules prevent risky automation—earning a three-season honor. Along the way, SmartRoute—predicting city gridlock 15–60 minutes early across nearly 10,000 streets—won 3rd Place at WebDev Adventure (05/2026) before a live Thu Duc rebuild in 11/2026.",
    "Those two unrewarded hackathons forged what mattered next: mentoring Giong Ong To High School students on ChiChan (01–10/2026) for the national science fair, keeping verified youth health guidelines (including Penal Code Art. 170 and Helpline 111) inside caring AI characters teenagers can actually confide in. Across 03–12/08/2026 at Binh Tho Center (26a Street 13, Thu Duc), volunteering with F-Code × SiTiGroup on \"Trao Em Sắc Hạ\" brought interactive voice and camera games directly to neighborhood children. Away from keyboards too, helping cook free temple meals on lunar full moons (2022–Present) and standing holiday security shifts with the Local Mobile Militia (04/2025–Present) keep me grounded and disciplined.",
    "Today, anchored by seven Coursera Specializations across Software Engineering (HKUST), UX Research & Web Design (Michigan), Java (Duke & UC San Diego), Generative AI (IBM), and Academic Inquiry (Sydney), I am intentionally moving past the rush of shipping a working screen that leaves chaos behind—committing instead to clean structure, readable code, and dependable systems teams can maintain and grow for years.",
  ],
  awwwardsHeading: "7X COURSERA",
  awwwardsCopy:
    "Seven completed Coursera Specializations pairing hands-on competition speed with UX research, clean software design, and practical AI skills.",
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "tl-dvt-hs",
    period: "09/2021 – 05/2024",
    title: "Duong Van Thi High School (Cohort #3)",
    context:
      "Joined the third graduating class of a newly opened high school in Thu Duc City and earned a spot on the Informatics contest team.",
    category: "education",
  },
  {
    id: "tl-web-spark",
    period: "01/2022 – 05/2022",
    title: "Self-Taught Web Curiosity",
    context:
      "After COVID-19 lockdowns in Grade 10 Term 2, started self-studying HTML, CSS, and JavaScript—copying and editing React, Tailwind, Angular, and Bootstrap templates to understand how websites work.",
    category: "engineering",
  },
  {
    id: "tl-stem-club",
    period: "2021 – 2023",
    title: "Inaugural STEM/STEAM Co-Founder",
    context:
      "Trusted by our IT teacher to co-found the school's very first STEM/STEAM club, coaching classmates into city robotics and self-driving car contests for over a year.",
    highlight: "Co-Founder",
    category: "community",
  },
  {
    id: "tl-temple-kitchen",
    period: "2022 – Present",
    title: "Temple Kitchen Volunteering",
    context:
      "Joining friends, monks, and local donors on lunar full moons and major holidays to prepare free meals for the community—keeping care tangible offline.",
    category: "community",
  },
  {
    id: "tl-thuduc-olympiad",
    period: "06/2022",
    title: "Thu Duc City Youth Informatics",
    context:
      "Won 2nd Prize in the district coding contest at age sixteen representing newly built Duong Van Thi High School.",
    highlight: "2nd Prize",
    category: "award",
  },
  {
    id: "tl-chem-pivot",
    period: "09/2023 – 05/2024",
    title: "Grade 12 Chemistry Olympiad Pivot",
    context:
      "Left the coding team I loved to join the Chemistry Olympiad team when Informatics wasn't counted for core university admission—choosing long-term goals over short-term attachment.",
    highlight: "Heart vs. Horizon",
    category: "education",
  },
  {
    id: "tl-fptu-se",
    period: "09/2024 – 12/2028",
    title: "FPT University HCMC — B.Eng. SE",
    context:
      "Entered Software Engineering at eighteen on FPT's brisk three-semester-per-year calendar (expected graduation 12/2028).",
    highlight: "3 Terms / Yr",
    category: "education",
  },
  {
    id: "tl-fcode",
    period: "2024 – Present",
    title: "F-Code Technical Club",
    context:
      "Joined peer builders in FPT University's oldest student tech club (12 years running)—growing through code reviews, shared projects, and community outreach.",
    category: "community",
  },
  {
    id: "tl-ai-craft",
    period: "2024 – 2026",
    title: "Wave 1 AI & $0 Cost Discipline",
    context:
      "Early ChatGPT and Cursor adopter: tested how AI tackled even tiny bugs I already knew how to fix, tracing its thinking to build reliable workflows often costing $0.",
    category: "engineering",
  },
  {
    id: "tl-militia",
    period: "04/2025 – Present",
    title: "Local Mobile Militia",
    context:
      "Serving neighborhood security shifts during public holidays while others rest and helping local residents—building stamina and ironclad discipline.",
    highlight: "Civic Duty",
    category: "community",
  },
  {
    id: "tl-seal-fall",
    period: "01–02/11/2025",
    title: "SEAL Fall 2025 · Website QA (Team UNDERATE)",
    context:
      "Opened a three-season SEAL Hackathon streak hosted by FPTU HCMC's SE Dept & CTSV (theme: \"AI Agents for Software Innovation\")—leading Team UNDERATE's visual website checker to 3rd Place (Top 3).",
    highlight: "Top 3 / 3rd",
    category: "award",
  },
  {
    id: "tl-seal-sprints",
    period: "11–12/04 & 15–16/08/2026",
    title: "SEAL Spring & Summer · Safe AI & Factory IoT",
    context:
      "Spring 2026 built an employee Q&A assistant locked strictly to company documents; Summer 2026 paired live factory sensors with safety rules where AI recommends actions and humans stay in control—earning three-season SEAL completion honors.",
    highlight: "3-Season Streak",
    category: "engineering",
  },
  {
    id: "tl-chichan-mentor",
    period: "01/2026 – 10/2026",
    title: "Technical Mentor · ChiChan",
    context:
      "Carried SEAL lessons into mentoring Giong Ong To High School students for the national science contest—keeping youth health guidelines inside caring AI characters teens trust.",
    highlight: "Tech Mentor",
    category: "community",
  },
  {
    id: "tl-webdev-adventure",
    period: "05/2026",
    title: "WebDev Adventure · UIT VNU-HCM",
    context:
      "Co-built SmartRoute to predict city traffic jams 15–60 minutes early across nearly 10,000 HCMC corridors at ~98% accuracy, later rebuilt live in 11/2026.",
    highlight: "3rd Place",
    category: "award",
  },
  {
    id: "tl-bright-summer",
    period: "03–12/08/2026",
    title: "Bright Summer (Trao Em Sac Ha)",
    context:
      "Volunteered with F-Code × SiTiGroup every Monday & Wednesday at Binh Tho Center (26a Street 13, Thu Duc) across 3 phases—closing with interactive AI riddle and camera games for local kids.",
    category: "community",
  },
  {
    id: "tl-system-thinking",
    period: "Late 2026 – Present",
    title: "System Thinking Maturity",
    context:
      "Stepping intentionally past \"get the screen working fast\" habits toward clean structure, readable code, and dependable systems built to maintain and grow long-term.",
    highlight: "Current Focus",
    category: "engineering",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-umich-ux",
    date: "10/2026",
    title: "User Experience Research and Design Specialization",
    issuer: "University of Michigan",
    focus: "Understanding users, usability testing & intuitive design",
  },
  {
    id: "cert-hkust-se",
    date: "07/2026",
    title: "Software Engineering Specialization",
    issuer: "The Hong Kong University of Science and Technology",
    focus: "Software planning, structured teamwork & reliable testing",
  },
  {
    id: "cert-ibm-genai-fund",
    date: "06/2026",
    title: "Generative AI Fundamentals Specialization",
    issuer: "IBM",
    focus: "How AI models work, prompt clarity & practical workflows",
  },
  {
    id: "cert-ibm-genai-exec",
    date: "05/2026",
    title: "Generative AI for Executives and Business Leaders Specialization",
    issuer: "IBM",
    focus: "Real business value, safe AI guardrails & team adoption",
  },
  {
    id: "cert-duke-java",
    date: "01/2026",
    title: "Object Oriented Programming in Java Specialization",
    issuer: "Duke University & UC San Diego",
    focus: "Clean modular code, data organization & Java design",
  },
  {
    id: "cert-umich-web",
    date: "09/2025",
    title:
      "Web Design for Everybody: Basics of Web Development & Coding Specialization",
    issuer: "University of Michigan",
    focus: "Accessible layouts, clean styling & mobile-friendly websites",
  },
  {
    id: "cert-usyd-acad",
    date: "05/2025",
    title: "Academic Skills for University Success Specialization",
    issuer: "The University of Sydney",
    focus: "Critical thinking, research habits & clear communication",
  },
];

export const CONTACT_CONTENT: ContactContentData = {
  title: "Contact",
  tags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/Ho Chi Minh City",
  ],
  introCopy:
    "Looking for a software intern, planning a user-friendly web product, or exploring a practical AI idea—let's talk.",
  questions: [
    {
      id: "name",
      question: "01 / What should I call you?",
      placeholder: "Your name or team",
      type: "text",
    },
    {
      id: "email",
      question: "02 / Where should I write back?",
      placeholder: "you@company.com",
      type: "email",
    },
    {
      id: "message",
      question: "03 / What are we building or exploring together?",
      placeholder:
        "Project goal, internship role, timeline, or any question...",
      type: "textarea",
    },
  ],
  submitLabel: "Prepare Message",
  successMessage:
    "Your note is ready to fly. Send it straight to damletuananh123@gmail.com, or find my work on GitHub and LinkedIn anytime.",
};
