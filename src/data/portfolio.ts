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
  roleTitle: "Full-Stack Developer & System Thinker",
  tagline:
    "Software Engineering @ FPT University · Architecture, Applied AI & Tactile Craft",
  heroBio: [
    "I’m Dam Le Tuan Anh — a full-stack builder at FPT University Ho Chi Minh City (Class of 2028), learning to trade frantic sprints for calm, enduring architecture.",
  ],
  manifestoTitle: "[Craft & System Thinking]",
  manifestoBody:
    "Anyone can force a screen to render by Friday if they ignore the wreckage behind it. I am practicing the harder discipline: drawing clean boundaries before the first line is written, testing every AI assumption line by line, and leaving systems calm enough for the next engineer to inhabit.",
  midNoteTitle: "BeChoVang / Cún",
  midNoteBody:
    "In Vietnamese, 'chó vàng' is a loyal village dog—patient, observant, and faithful through every rebuild (my GitHub handle @bechovang).",
  locationLabel: "Ho Chi Minh City",
  coordinates: "/ 10.7770° N // 106.6954° E",
  coordinateLines: ["/ 10.7770° N", "// 106.6954° E"],
  locationUrl: "https://www.google.com/maps/place/Ho+Chi+Minh+City,+Vietnam/",
  addressLines: ["Dam Le Tuan Anh", "Ho Chi Minh City, Vietnam"],
  email: "damletuananh123@gmail.com",
  barcodeLabel: "damletuananh123@gmail.com",
  barcodeHref: "mailto:damletuananh123@gmail.com",
  heroTags: [
    "/Full-Stack",
    "/System Thinking",
    "/Applied AI",
    "/Ho Chi Minh City",
  ],
  footerTags: [
    "/Full-Stack",
    "/System Thinking",
    "/Applied AI",
    "/FPT University HCMC",
  ],
  footerInvite:
    "Always glad to connect over software engineering internships, resilient full-stack products, and grounded applied-AI work—in Ho Chi Minh City or anywhere teams build with care.",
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
    category: "3rd Place Agile QA · SEAL Underrate (Fall 2025)",
  },
  {
    id: "award-thuduc",
    title: "Thu Duc Youth Informatics",
    count: "2nd",
    category: "District Algorithmic Olympiad · Age 16 (06/2022)",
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
    services: ["Next.js 15 & MapLibre GL", "XGBoost & FastAPI WS", "GraphHopper Routing", "TomTom GIS Telemetry"],
    tags: ["Next.js 15", "MapLibre GL", "XGBoost", "FastAPI"],
    year: "2026",
    summary:
      "Forecasting Ho Chi Minh City traffic +15/+30/+60 min across 9,841 segments at 97.78% XGBoost accuracy, rebuilt in 11/2026 as a live TomTom GIS command center.",
    designCredit: "Built with Nguyen Ngoc Phuc & Than Nhat Huy · UIT WebDev Adventure",
    liveUrl: "https://github.com/bechovang/webdev-vong-2",
    featured: true,
    layoutStyle: 1,
    primaryMedia: {
      imageSrc: "/media/projects/project-01.jpg",
      alt: "Elevated twilight river bridges carrying luminous long-exposure amber traffic light ribbons across dark water, an editorial metaphor for SmartRoute urban transit forecasting",
    },
    secondaryMedia: {
      imageSrc: "/media/projects/project-01-detail.jpg",
      videoSrc: "/media/videos/project-01.webm",
      alt: "Low-angle macro study of rain-slick nocturnal asphalt reflecting glowing amber vehicle lights in wet ripples, evoking SmartRoute corridor-level congestion forecasting",
    },
    delaySecondary: 0.35,
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/smartroute-gis-command-169.jpg",
          alt: "SmartRoute Thu Duc GIS Command Center: real-time corridor monitoring, Level of Service polyline layers, and live traffic telemetry stream",
        },
        caption:
          "Thu Duc GIS Command Center: real-time corridor monitoring, Level of Service polyline layers, and live traffic telemetry across 9,841 road segments.",
      },
      {
        type: "text",
        heading: "Seeing Gridlock Before It Arrives",
        paragraphs: [
          "Ordinary navigation apps confess to a jam only after your wheels have stopped turning. Built for the WebDev Adventure National Track (UIT – VNU-HCM, 05/2026), SmartRoute asked a quieter question: what will Level of Service (LOS A–F) look like 15, 30, and 60 minutes from now—and which route, leaving when, will still be clear by then?",
          "The data fought back first. Our historical Ho Chi Minh City dataset—33,441 observations recorded between 07/2020 and 04/2021—was missing max_velocity in 85.2% of rows, while free-flowing LOS A alone made up 39.7% of labels. A naive 8-feature baseline managed just 24.6% test accuracy.",
          "Scale fought back next. One DOM marker per road felt fine for 40 Thu Duc streets, but a citywide SQLite graph of 84,000 OpenStreetMap segments and 577,000 nodes choked every frame—and TomTom's free tier caps live lookups at 2,500 calls a day.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/smartroute-ablation-43.jpg",
          alt: "SmartRoute ablation benchmark from IEEE report showing test accuracy jumping from 24.6% baseline to 97.78% across 23 engineered features",
        },
        right: {
          imageSrc: "/media/projects/smartroute-features-43.jpg",
          alt: "Top 15 feature importance chart highlighting imputed velocity, minute of day, night indicator, and lag_1 driving SmartRoute XGBoost predictions",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/smartroute-route-forecast-43.jpg",
          alt: "SmartRoute route comparison and +30 min forecast horizon evaluating Hanoi Highway vs Ring Road 2 via Kha Van Can to bypass peak congestion",
        },
        align: "left",
        heading: "Feature Discipline and Predictive Routing",
        paragraphs: [
          "We kept only what we could verify. Missing speeds were imputed by street-type median, then 23 features—temporal rhythm, spatial context, six autoregressive lags, rolling statistics, and historical means—fed XGBoost on a strict temporal split: training through 31/03/2021, validation on 01–14/04, and testing from 15/04 onward. Rolling features alone lifted accuracy from 43.4% to 95.8%, and the full model reached 97.78% on the temporal test set (96.62% Macro F1), holding 98.67% on unseen road segments.",
          "Departures are scored as duration × 0.6 + congestion × 0.25 + risk × 0.15. When a commuter plots VNU to Vo Van Ngan during evening rush, the +30 min forecast horizon detects that Hanoi Highway will degrade to LOS D (heavy slowdown with +8.5m delay). The engine immediately recommends diverting via Ring Road 2 and Kha Van Can (LOS B free-flow), dodging three extended signal cycles, lowering risk by 65%, and saving 8 to 10 minutes.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/smartroute-tomtom-incidents-43.jpg",
          alt: "SmartRoute live TomTom telemetry feed tracking bottlenecks across Vo Van Ngan, Cat Lai Port, and Hanoi Highway with speed drop metrics",
        },
        right: {
          imageSrc: "/media/projects/smartroute-qwen-assistant-43.jpg",
          alt: "SmartRoute Qwen Traffic Assistant answering natural language inquiries on Vo Van Ngan congestion and alternative routing via Kha Van Can",
        },
      },
      {
        type: "text",
        heading: "Real-Time Telemetry and Conversational Guidance",
        paragraphs: [
          "In 11/2026, eight of my commits turned the companion webdev-traffic-AI repository into a unified Thu Duc GIS command center over FastAPI WebSockets. A consolidated 15-minute scraper queries TomTom live flow and incident feeds in batch—spending only 960 calls a day to stay well clear of the 2,500 free-tier ceiling—and streams real-time speed drops (such as -38.5% at Cat Lai Port and -67% at central Vo Van Ngan) directly into the routing cache.",
          "Rather than forcing drivers to decipher crowded map layers while in motion, an eight-intent Vietnamese assistant powered by Qwen on OpenRouter provides natural-language guidance. Asking 'Đường Võ Văn Ngân 30 phút nữa có kẹt không?' triggers an instant forecast lookup, reports the expected LOS D delay, and renders a one-tap alternative detour directly on the interactive map canvas.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-smartroute-map.jpg",
            alt: "SmartRoute mobile responsive map view displaying Thu Duc road network colored by Level of Service A–F",
          },
          {
            imageSrc: "/media/projects/mobile-smartroute-nav.jpg",
            alt: "SmartRoute mobile navigation drawer showing VNU to Vo Van Ngan route options with +30 min forecast slider",
          },
          {
            imageSrc: "/media/projects/mobile-smartroute-ai.jpg",
            alt: "SmartRoute mobile Qwen AI conversational assistant providing natural-language congestion predictions",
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
    role: "Ideation, Architecture & Frontend Lead",
    services: ["Playwright & Multi-Agent QA", "MQTT Self-Healing IIoT", "Next.js 16 & FastAPI", "PostgreSQL & SQLite WAL"],
    tags: ["Next.js 16", "FastAPI", "Playwright", "MQTT IIoT"],
    year: "2025–2026",
    summary:
      "Three FPTU SEAL Hackathon seasons: Top 3 Agile QA with Playwright and Claude 3.5 agents, document-bound RAG, then safety-shielded MQTT self-healing IIoT agents.",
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
          "Three consecutive FPTU SEAL seasons—from Playwright multi-agent QA (11/2025) to safety-shielded MQTT self-healing factory agents (08/2026).",
      },
      {
        type: "text",
        heading: "Three Seasons, Three Failure Modes",
        paragraphs: [
          "Hosted by FPT University HCMC's Software Engineering Department and Student Affairs Office (CTSV) across a three-semester calendar, SEAL asks student teams to resolve messy engineering failure modes inside 48 hours. Our team, UNDERATE, entered three consecutive seasons—Fall 2025, Spring 2026, and Summer 2026—and each brief exposed a different way software quietly breaks.",
          "In Fall 2025 the pain was responsive QA. Checking every page across desktop, tablet, and phone by hand is slow, yet handing raw HTML to a language model invites phantom CSS bugs, because the model never sees rendered pixels or real performance metrics.",
          "By Summer 2026 the stakes turned physical. Factory telemetry drifts past static thresholds, MQTT messages arrive out of order with conflicting timestamps, spoofed sensors masquerade as actuator faults, and operators drown in alerts—while an autonomous LLM publishing raw actuator commands could damage real machinery.",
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
          alt: "SEAL IIoT zero-backend browser digital twin capturing live 4 Hz sensor telemetry, Kalman filtering, and anomaly simulation",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-02-detail.jpg",
          alt: "Teammates collaborating around a laptop during a SEAL Hackathon build sprint at FPT University",
        },
        align: "right",
        heading: "Evidence First, Actuators Last",
        paragraphs: [
          "For Fall 2025 we built SEAL Underrate on Next.js 16, FastAPI, and PostgreSQL. Headless Playwright captures three viewports; Pillow LANCZOS shrinks each screenshot to sit beside trimmed HTML and Lighthouse metrics. A Code Analyst and a Vision Analyst then run in parallel before a temperature-zero Claude 3.5 Sonnet synthesizer returns strict, parse-guarded JSON.",
          "After Spring 2026 narrowed our focus to RAG bounded strictly by verified company documents, Summer 2026's seal-iot watched six devices and ten signals over MQTT-over-WSS with QoS 1. Adaptive drift detectors and causal diagnosis isolate root causes, but only a deterministic SafetyShield and a single ActExecutor may publish commands—the LLM advises, never actuates.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/seal-twin-trace-43.jpg",
          alt: "Multi-agent orchestration trace in seal-iot-demo auditing IoT observation, safety envelope checks, and verified workorder creation",
        },
        right: {
          imageSrc: "/media/projects/seal-safety-ops-43.jpg",
          alt: "SEAL SafetyShield HITL decision gate showing verified work order WO-1001 and learned runbook wiki memory",
        },
      },
      {
        type: "text",
        heading: "Verified Outcomes Across Three Seasons",
        paragraphs: [
          "Fall 2025 opened with 3rd Place (Top 3 Finalist) in the Agile QA track on 01–02/11/2025. Summer 2026 shipped two complementary artifacts: the seal-iot engine, verified by 64 automated tests—five replaying real HAI 21.03 industrial attack telemetry, with benchmark labels quarantined away from detection—and seal-iot-demo, a zero-backend browser digital twin running drift detection, Kalman filtering, and what-if simulation at roughly 4 Hz.",
          "Spring and Summer brought no stage trophies. Still, completing all three consecutive editions earned official organizer recognition at Summer 2026—a quieter reward that taught us persistence compounds faster than any single podium, and that each season's lessons only pay off when carried into the next.",
          "Those habits—strict JSON schema boundaries, document-grounded retrieval, and safety-first state machines where AI may suggest but deterministic code always decides—are exactly what I later carried into ChiChan's mentorship and StorageHub's payment rules.",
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
    services: ["Live2D + Kokoro ONNX", "GPT-4o-mini Vision WS", "FastAPI & WebSockets", "Edge/Stage Resilience"],
    tags: ["FastAPI", "WebSockets", "Live2D", "Multimodal AI"],
    year: "2026",
    summary:
      "Dual-server AI gala games for Binh Tho children (08/2026): KOON, a Live2D riddle host with instant cached voice lines, and Tìm Nắng, a 2–6-team vision race.",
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
          "Gala recap at Binh Tho Center: F-Code × SiTiGroup volunteers beside autonomous Live2D and AI vision games.",
      },
      {
        type: "text",
        heading: "A Stage With No Human Referee",
        paragraphs: [
          "Across August 3–12, 2026—every Monday and Wednesday at Binh Tho Center, 26a Street 13, Thu Duc—Bright Summer (Trao Em Sac Ha) grew from grassroots prep and STEM crafts into the Gala LHTT Summer 2026 showcase. F-Code volunteers built the gala's interactive AI games.",
          "One stage rule changed everything: no MC or volunteer could mediate play. Children had to speak or show objects directly to the AI. Yet browser speech recognition routinely drops Vietnamese diacritics from young voices in a noisy hall, replies had to keep polite \"dạ/thưa\" grammar, and anything slower than two or three seconds lost a child's attention.",
          "Venue Wi-Fi could also vanish mid-show, stalling any pipeline that depended entirely on the cloud. The software had to be patient, fast, and impossible to strand.",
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
          alt: "KOON interactive web stage displaying five unlocked rainbow arches, a Vietnamese riddle prompt, and speech transcript feedback",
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
        heading: "Strict Answers, Spoiler-Free Hints",
        paragraphs: [
          "In KOON, each answer loses accents, spaces, and leading classifiers like \"con\" or \"trái,\" then must match an alias exactly—fuzzy matching was cut after \"con gà\" passed for \"sư tử.\" Hits fire pre-cached Kokoro clips instantly; anything else reaches gpt-4o-mini, which never sees the answer, while a _leaks_answer() backstop discards spoilers.",
          "In Tìm Nắng, two to six team stations send webcam frames to gpt-4o-mini vision, scoring N..1 points by finish order while a master audio queue announces every team in turn.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/siti-timnang-master-43.jpg",
          alt: "Tìm Nắng master scoreboard UI tracking live scores and finish-order medals across four student teams",
        },
        right: {
          imageSrc: "/media/projects/siti-timnang-station-43.jpg",
          alt: "Tìm Nắng team vision station scanner matching a green bottle with GPT-4o-mini vision and awarding finish points",
        },
      },
      {
        type: "text",
        heading: "What Survived the Live Stage",
        paragraphs: [
          "We delivered two self-contained FastAPI WebSocket apps running side by side. KOON (port 8000) guides children through a seven-riddle rainbow quest, pausing at operator-cued intro and recap stops so the hall can shout back before a magic reveal and recap video. Tìm Nắng (port 8001) runs six blind-bag rounds for two to six teams, with spoken scores and N..1 rank points.",
          "Input stays locked while the AI grades, so overlapping shouts never pile up. Exact alias matching, local Kokoro speech, and pre-recorded voice packs keep working offline, while force-accept, skip, replay, and manual vision approval let an operator rescue any glitch—no volunteer stepping in, no frozen screen.",
          "Strip away the engineering ego, and what remained visible on stage was simple: children crowding the laptops, laughing at KOON's riddles, and asking to play again. That, more than any latency number, was the real test we had built for.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: false,
        screens: [
          {
            imageSrc: "/media/projects/mobile-siti-a.jpg",
            alt: "KOON portrait UI showing the glowing five-band rainbow, fox host, and Vietnamese answer bar",
          },
          {
            imageSrc: "/media/projects/mobile-siti-b.jpg",
            alt: "Tìm Nắng mobile master scoreboard tracking team rankings and operator controls",
          },
          {
            imageSrc: "/media/projects/mobile-siti-c.jpg",
            alt: "Tìm Nắng mobile station scanner capturing target objects and confirming vision points",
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
            title: "Zero-MC Live Stage · KOON (:8000) & Tìm Nắng (:8001)",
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
    role: "System Architect & Technical Mentor",
    services: [
      "768-dim pgvector RAG",
      "Gemini SSE Streaming",
      "FastAPI & Supabase",
      "Next.js 16 App Router",
    ],
    tags: ["Next.js 16", "FastAPI", "pgvector", "Gemini AI"],
    year: "2026",
    liveUrl: "https://github.com/damletuananh/chichan_platform",
    summary:
      "Mentoring high-school researchers on an adolescent health & safety platform: 768-dim pgvector RAG, Gemini SSE streaming, anti-evasion moderation, Next.js 16.",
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
          "22 PostgreSQL tables, 768-dim pgvector retrieval, and five empathetic Gemini personas, deployed at chichan.vercel.app.",
      },
      {
        type: "text",
        heading: "Questions Teenagers Cannot Ask Aloud",
        paragraphs: [
          "From January to October 2026, I mentored student researchers at Giong Ong To High School as they prepared ChiChan for a national scientific showcase. Teenagers carry urgent questions about puberty, consent, cyber-grooming, and sextortion, yet search engines return age-inappropriate noise, asking parents feels paralyzing, and ungrounded chatbots can hallucinate harmful advice.",
          "The students envisioned a four-role platform: courses, quizzes, an anonymous forum, and five AI roleplay rooms. Deploying it across Vercel, Render, and Supabase's transaction pooler exposed real production walls. Holding database sessions open through multi-second token streams exhausted a ten-connection pool; serverless proxies timed out long chats; Next.js 16 baked API URLs into static bundles; and synchronous bcrypt froze the event loop during registration bursts.",
          "Each wall became a chance to teach why boundaries matter, not just how to patch them.",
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
          alt: "Ascending stepped layers of translucent parchment framed by cut amber blocks on warm travertine stone, symbolizing ChiChan structured 768-dim pgvector RAG boundaries",
        },
        align: "right",
        heading: "Short Transactions, Honest Guardrails",
        paragraphs: [
          "Rather than holding one database session across an entire AI reply, our chat stream opens two brief transactions. The first saves the student's message and retrieves the two closest guideline chunks through 768-dim pgvector HNSW search; the connection closes before Gemini starts streaming; the second briefly reopens to record scores. A custom parser streams the persona's dialogue live while structured JSON fields finish behind it.",
          "Moderation strips zero-width characters and collapses Cyrillic and leetspeak homoglyphs across 40+ patterns, yet whitelists clinical safety phrases like \"dụ dỗ\" (to lure) so real warnings are never censored. A force-dynamic /api/app-config route, enforced by a build-time check, keeps backend URLs out of compiled bundles, and bcrypt hashing moves off the event loop.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/chichan-roleplay-43.jpg",
          alt: "ChiChan interactive AI roleplay room with Hoàng Nam practicing online boundary safety and safety-score progression",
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
          "ChiChan now runs at chichan.vercel.app on 22 normalized tables with idempotent migrations, Coursera-style quiz cooldowns (three attempts, a 15-minute wait, an 80% pass mark), and roughly 350 KB trimmed from client bundles by lazy-loading PDF export, image capture, and confetti libraries only when needed.",
          "Five calibrated roleplay rooms give each hard topic a human face: Hoàng Nam on stranger safety, Tuấn Anh on sextortion—citing Vietnamese Penal Code Article 170 and the National Child Protection Helpline 111—Dr. Minh Trang on adolescent health, Bảo Khang on parent-teen dialogue, and Linh Chi on body-shaming support.",
          "For me as their mentor, the payoff was watching first-time engineers inherit strict routers → services → repositories → models boundaries distilled from two SEAL seasons—where every AI turn traces back to verified guidelines, and every design choice can be explained calmly to competition judges.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-chichan-a.jpg",
            alt: "ChiChan portrait stack pairing the Giong Ong To High School hero screen and structured learning catalog",
          },
          {
            imageSrc: "/media/projects/mobile-chichan-b.jpg",
            alt: "ChiChan mobile plate featuring Dr. Minh Trang counselor persona above live boundary-safety dialogue",
          },
          {
            imageSrc: "/media/projects/mobile-chichan-c.jpg",
            alt: "ChiChan mobile persona pair featuring Linh Chi and Bảo Khang roleplay counselors",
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
            title: "22 PG Tables · 768-dim pgvector Live Deployment",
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
    role: "Frontend Lead & System Design",
    services: ["React 19, Vite & Three.js", "Java 21 & Spring Boot 4", "MySQL 8.4 & Flyway", "PayOS HMAC Webhooks"],
    tags: ["React 19", "Spring Boot 4", "MySQL 8.4", "Three.js"],
    year: "2026",
    designCredit: "StorageHub (CargoDepot mirror) w/ An, Phuc, Nhat Huy & Phu",
    liveUrl: "https://github.com/damletuananh/CargoDepot",
    summary:
      "StorageHub (CargoDepot): a contract-first self-storage platform with a React 19 + Three.js warehouse twin, Java 21 Spring Boot 4, MySQL 8.4, and PayOS webhooks.",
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
          "StorageHub (CargoDepot): a contract-first React 19 and Three.js warehouse twin over Spring Boot 4 and MySQL 8.4.",
      },
      {
        type: "text",
        heading: "When Screens Drift From Shelves",
        paragraphs: [
          "What began as a Phase 0 UI proposal for our SWP391 course grew, in September 2026, into StorageHub—mirrored as CargoDepot—a five-role, 29-screen self-storage platform. Warehouse software fails wherever screens drift from physical bays: two shoppers pay deposits for the same unit milliseconds apart, staff drag tasks to Done without collecting rent or signatures, expired holds wait on racy batch jobs, and rounding or timezone slips quietly corrupt VND ledgers.",
          "The naive fixes make it worse. Locking a unit on click lets unpaid users hoard bays; letting React compute expiry dates forks client state from server truth; and outsourcing auth to Auth0 or contract scans to public Cloudflare R2 links would split user identity and expose private signed documents.",
          "We needed one source of truth that the warehouse floor, the payment gateway, and the interface could all agree on.",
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
          alt: "StorageHub multi-facility directory screen isolating depots, pricing policies, and capacity status",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-05-detail.jpg",
          alt: "Twilight geometric concrete warehouse vaults and monumental columns lit by warm amber recessed slits under a dusk sky, evoking StorageHub's Spring Boot and MySQL 8.4 durability",
        },
        align: "left",
        heading: "Payment First, Truth on Read",
        paragraphs: [
          "Everything starts from a 2,797-line OpenAPI contract and 22 Flyway-owned MySQL 8.4 entities storing VND as exact decimals. Checkout never locks a bay before payment: whoever settles the deposit first holds it. PayOS webhooks are HMAC-verified and lock the unit row; the first payment wins the reservation and a draft contract, while any concurrent loser is flagged for refund through an isolated support ticket that cannot trigger retry storms.",
          "Time-based states like no-show expiry and late fees derive idempotently on read. Committing rent outside the check-in lock with Propagation.NOT_SUPPORTED ended MySQL foreign-key deadlocks. On the frontend, React 19 and Vite pair Neo-Brutalist tokens with a Three.js two-floor warehouse viewer for picking live units.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/storagehub-sizes-43.jpg",
          alt: "StorageHub unit size catalog from 1.5 m² lockers to 16.0 m² commercial bays with axonometric diagrams",
        },
        right: {
          imageSrc: "/media/projects/storagehub-kanban-43.jpg",
          alt: "StorageHub operations Kanban board enforcing check-in, checkout, cleaning, and server-side 409 snap-back gates",
        },
      },
      {
        type: "text",
        heading: "Guardrails the Floor Can Feel",
        paragraphs: [
          "Operational rules now live in the system rather than in staff memory. Dragging a Kanban card to Done returns a structured 409 TASK_SNAP_BACK whenever a closing step is missing—rent not collected, contract not signed, access code not handed over, or settlement not confirmed—and the card simply snaps back to its column.",
          "Access codes stay masked until post-payment check-in; unsigned seven-day extension addendums roll back cleanly; and forced liquidation locks re-rental behind a mandatory cleaning task. Across 42 Flyway migrations, a 5,000 ₫ minimum deposit that clears PayOS's 2,000 ₫ bank floor, and pricing-policy snapshots, every rule is enforced server-side, never by convention.",
          "Leading the frontend alongside An, Phuc, Nhat Huy, and Phu, I authored nineteen StorageHub pull requests—Neo-Brutalist Three.js unit picking, four-person shift scheduling, multi-facility isolation, and role-scoped Kanban flows—each binding the interface to server truth instead of inventing it.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-storage-a.jpg",
            alt: "StorageHub Step 01 Neo-Brutalist UI card featuring the interactive Three.js 3D unit picker",
          },
          {
            imageSrc: "/media/projects/mobile-storage-b.jpg",
            alt: "StorageHub Step 02 Neo-Brutalist UI card highlighting QR deposit payment and contract reservation",
          },
          {
            imageSrc: "/media/projects/mobile-storage-c.jpg",
            alt: "StorageHub Step 03 Neo-Brutalist UI card showing masked access code release at depot check-in",
          },
        ],
      },
      {
        type: "awards",
        heading: "Engineering Scope",
        awards: [
          {
            title: "Frontend Lead · 19 PRs Across 29 Screens (SWP391)",
            organization: "StorageHub",
            year: "09/2026",
          },
          {
            title: "42 Flyway Migrations · PayOS HMAC & 409 Snap-Back",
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
    role: "Creator & Systems Engineer",
    services: ["Dual-Stack LIFO Engine", "Command Pattern (Java)", "Servlet 3.1 & Gson API", "HTML5 Canvas & JSP"],
    tags: ["Java", "HTML5 Canvas", "Dual-Stack LIFO", "Command Pattern"],
    year: "2025",
    liveUrl: "https://github.com/damletuananh/UndoRedo-Canvas",
    summary:
      "An HTML5 Canvas backed by a Java Servlet Command Pattern and a dual-stack LIFO engine capped at 50: O(1) push/pop, redo pruning, and Ghost-Undo protection.",
    featured: true,
    layoutStyle: 6,
    primaryMedia: {
      imageSrc: "/media/projects/project-06.jpg",
      alt: "Sweeping midnight-indigo and amber ink brushstrokes on textured cotton rag paper beside stacked dark-blue and amber discs, an editorial metaphor for UndoRedo Canvas",
    },
    secondaryMedia: {
      imageSrc: "/media/projects/project-06-detail.jpg",
      videoSrc: "/media/videos/project-06.webm",
      alt: "Dual parallel vertical stacks of smooth dark-blue and amber pigment stones aligned on travertine beside cotton rag paper, symbolizing UndoRedo Canvas O(1) Dual-Stack LIFO history",
    },
    delaySecondary: 0.35,
    caseStudyBlocks: [
      {
        type: "fullscreen169",
        media: {
          imageSrc: "/media/projects/wide-06.jpg",
          videoSrc: "/media/videos/project-06.webm",
          alt: "Overhead canvas studio worktable pairing sweeping midnight-indigo and amber ink brushstrokes on cotton rag paper with dual parallel vertical stacks of dark-blue and amber pigment stones",
        },
        caption:
          "Java Command Pattern and bounded dual-stack LIFO invariants driving an HTML5 Canvas that survives page reloads.",
      },
      {
        type: "text",
        heading: "Making Stacks Visible, Not Abstract",
        paragraphs: [
          "In Data Structures and Algorithms (CSD201), LIFO stacks usually live inside console output that hides why invariants matter. So I wired a real workspace instead: a Servlet 3.1 and JSP backend behind an 800×500 HTML5 canvas, where users add squares and circles and drag them into place.",
          "Real interaction immediately exposed three history bugs. Timeline hallucination: after undoing a move, a fresh edit left orphaned futures waiting on the redo stack. Unbounded growth: an uncapped history quietly bloats server session memory. Ghost-undo spam: clicking a shape and releasing on the same pixel fired zero-distance MOVE commands that polluted the undo stack.",
          "Each bug looked small on its own. Together, they broke the one promise every editor makes: that undo takes you exactly one honest step back.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/project-06.jpg",
          alt: "Overhead studio sheet of sweeping midnight-indigo and amber ink brushstrokes on textured cotton rag paper beside stacked state discs",
        },
        right: {
          imageSrc: "/media/projects/undoredo-ui-main-43.jpg",
          alt: "Authentic Canvas Undo/Redo Engine HTML5 workspace displaying toolbar actions and four interactive shapes",
        },
      },
      {
        type: "imageText",
        media: {
          imageSrc: "/media/projects/project-06-detail.jpg",
          alt: "Dual parallel vertical stacks of dark-blue and amber pigment stones resting on travertine, illustrating UndoRedo Canvas deterministic LIFO Undo and Redo invariants",
        },
        align: "right",
        heading: "Reversible Deltas, Bounded Memory",
        paragraphs: [
          "Rather than snapshotting every shape on each action, an IAction interface (execute and undo) isolates reversible deltas inside AddAction and MoveAction, which remembers old and new coordinates. UndoRedoManager pairs two ArrayDeque stacks capped at 50: every new action clears the redo stack, and the oldest record is evicted in O(1) with removeLast().",
          "History lives server-side: CanvasApiServlet stores the manager in HttpSession, so shapes and undo stacks survive an F5 reload without any database. In the browser, drags preview instantly on every mouse move, but a MOVE is committed only when the pointer travels more than one pixel.",
        ],
      },
      {
        type: "split5050",
        left: {
          imageSrc: "/media/projects/undoredo-ui-move-43.jpg",
          alt: "Live MoveAction transition on the Canvas Undo/Redo Engine updating shape coordinates cleanly after drag release",
        },
        right: {
          imageSrc: "/media/projects/undoredo-ui-undo-43.jpg",
          alt: "Deterministic LIFO Ctrl+Z undo state on the Canvas Undo/Redo Engine restoring the prior coordinate snapshot",
        },
      },
      {
        type: "text",
        heading: "Six Classes, Zero Surprises",
        paragraphs: [
          "The finished engine is six focused Java classes—IAction, Shape, AddAction, MoveAction, UndoRedoManager, and CanvasApiServlet—plus vanilla JavaScript that handles Ctrl+Z and Ctrl+Y shortcuts and top-down hit testing. Together they deliver deterministic ADD, MOVE, UNDO, REDO, and RESET transitions, with redo pruning, a hard memory ceiling, and no phantom history entries left behind.",
          "Honesty matters here: push, pop, and eviction run in O(1), while locating a shape by ID remains a linear list scan—a fair trade for fifty-step histories on a single canvas, and one I would rather state plainly than overclaim.",
          "Keeping scope deliberately tight—squares, circles, and reversible coordinates, without deletion trees or database round-trips—made every invariant visible. It forged a belief I still build on today: calm, predictable interfaces begin with disciplined state transitions underneath.",
        ],
      },
      {
        type: "mobileShowcase",
        darkSurface: true,
        screens: [
          {
            imageSrc: "/media/projects/mobile-undoredo-a.jpg",
            alt: "Canvas Undo/Redo Engine portrait screen showing initial square and circle placement",
          },
          {
            imageSrc: "/media/projects/mobile-undoredo-b.jpg",
            alt: "Canvas Undo/Redo Engine portrait screen after pushing Drag/Add actions onto the LIFO history stack",
          },
          {
            imageSrc: "/media/projects/mobile-undoredo-c.jpg",
            alt: "Canvas Undo/Redo Engine portrait screen after deterministic Ctrl+Z rollback and redo branch reset",
          },
        ],
      },
      {
        type: "awards",
        heading: "System Benchmarks",
        awards: [
          {
            title: "Dual-Stack Bounded LIFO Engine (50-Step Cap)",
            organization: "CSD201 · FPTU",
            year: "2025",
          },
          {
            title: "6 Focused Java Classes · Servlet HttpSession State",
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
      "3rd Place for SmartRoute—forecasting Ho Chi Minh City gridlock +15/+30/+60m ahead across 9,841 segments at 97.78% XGBoost accuracy, rebuilt live in 11/2026.",
    url: "https://github.com/bechovang/webdev-vong-2",
  },
  {
    id: "m-seal",
    name: "SEAL Hackathon · 3-Term Streak",
    category: "brand",
    year: "2025–2026",
    featured: true,
    tooltipLabel: "QA Podium -> RAG -> IoT Safety",
    tooltipNote:
      "Fall 2025 Top 3 Agile QA (SEAL Underrate), Spring 2026 document-bound company RAG chatbot, and Summer 2026 safety-shielded MQTT self-healing IIoT agents.",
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
      "Accelerated 3-semester-per-year Software Engineering degree in Ho Chi Minh City (09/2024 – 12/2028 expected).",
  },
  {
    id: "m-fcode",
    name: "F-Code Tech Club",
    category: "web",
    year: "2024–Now",
    featured: true,
    tooltipLabel: "12-Year Student Engineering Club",
    tooltipNote:
      "Builder, workshop peer, and Bright Summer outreach contributor inside FPT University's oldest student tech club.",
  },
  {
    id: "m-brightsummer",
    name: "Bright Summer · AI Playroom",
    category: "motion",
    year: "08/2026",
    featured: true,
    tooltipLabel: "03–12/08/2026 · Mon & Wed, Thu Duc",
    tooltipNote:
      "3-phase F-Code × SiTiGroup campaign at Binh Tho Center (26a Street 13), closing with KOON, a Live2D riddle host, and Tìm Nắng, a 2–6-team AI vision race.",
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
      "Mentored Giong Ong To High School students uniting 768-dim pgvector safety & health RAG, Gemini SSE streaming, and empathetic human personas.",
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
      "Entrusted to co-found Duong Van Thi High School's inaugural STEM/STEAM club, coaching city robotics & autonomous car teams.",
  },
  {
    id: "m-community",
    name: "Temple Kitchen & Mobile Militia",
    category: "brand",
    year: "2022–Now",
    tooltipLabel: "Grounded Away From Screens",
    tooltipNote:
      "Preparing free community temple meals on lunar full moons & holidays (01/2022–Now) alongside neighborhood mobile militia patrols (04/2025–Now).",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-frontend",
    number: "01",
    title: "Frontend & Interactive WebGL",
    description:
      "Calm, tactile React and Next.js interfaces tuned for responsive legibility, fluid motion, and viewport-bounded spatial data at 60 FPS.",
    items: [
      "Next.js 15 / 16 & React",
      "TypeScript & Tailwind CSS",
      "MapLibre GL Vector Maps",
      "Viewport-Bounded Rendering",
    ],
  },
  {
    id: "srv-backend",
    number: "02",
    title: "Backend & System Boundaries",
    description:
      "Decoupled APIs, honest domain state, and relational plus vector stores designed so future engineers can extend systems without fear.",
    items: [
      "FastAPI & Spring Boot",
      "PostgreSQL, pgvector & MySQL",
      "Supabase Auth & Storage",
      "OpenAPI Contracts & MQTT / WebSockets",
    ],
  },
  {
    id: "srv-ai",
    number: "03",
    title: "Applied AI, RAG & Sensor Agents",
    description:
      "Grounded retrieval pipelines, empathetic conversational personas, and real-time hardware telemetry constrained by strict verification boundaries.",
    items: [
      "768-dim pgvector Semantic RAG",
      "Multi-Agent & Persona Design",
      "Gemini SSE & OpenRouter / Claude",
      "XGBoost <2ms & Safety-Shielded IIoT",
    ],
  },
  {
    id: "srv-qa",
    number: "04",
    title: "QA Automation & Mentorship",
    description:
      "Deterministic Playwright checks, $0-discipline AI reasoning audits, and patient mentorship that turns younger students into independent builders.",
    items: [
      "Playwright Multi-Viewport QA",
      "Strict JSON Schema Guardrails",
      "$0-Cost AI Reasoning Audits",
      "Student & Outreach Mentorship",
    ],
  },
];

export const ABOUT_CONTENT: AboutContentData = {
  title: "About",
  headerSplit: { left: "TUAN", right: "ANH" },
  headerCenterNote:
    "Full-Stack Developer & System Thinker at FPT University HCMC — building calm architecture, applied AI & tactile craft.",
  tags: [
    "/Software Engineering",
    "/System Thinking",
    "/Applied AI",
    "/Ho Chi Minh City",
  ],
  introParagraph:
    "Born in 2006—the Year of the Dog—Dam Le Tuan Anh carries his childhood nickname \"Cún\" and the Vietnamese grass dog emblem into Software Engineering at FPT University Ho Chi Minh City (09/2024 – 12/2028), building calm, resilient systems with quiet care.",
  sinceHeadline:
    "From post-lockdown curiosity to system thinking—software matures the day clarity comes before speed.",
  bodyParagraphs: [
    "At home my parents called me \"Cún,\" and both family and teachers knew the same steady traits: respectful, polite, quick-witted, and eager to learn. At fifteen, entering Duong Van Thi High School's third cohort in Thu Duc City as post-COVID classes reopened in early 2022, that alertness kept me pulling apart open HTML, CSS, JavaScript, ReactJS, Tailwind CSS, AngularJS, and Bootstrap templates before formal theory—rebuilding designs just to watch how interfaces breathed. By June 2022, at sixteen, winning 2nd Prize at the Thu Duc City Youth Informatics Olympiad anchored that visual wonder in real algorithmic footing.",
    "Seeing promise in a small circle of us, our Informatics teacher trusted us to co-found the school's very first STEM/STEAM club (01/2022 – 05/2023), rallying teammates into citywide robotics and autonomous-vehicle contests to put a young school on the map. Then Grade 12 brought the hardest trade-off of my teens. Coding was what I loved most, yet Informatics did not count toward core university entrance admissions at the time—so I stepped off the Informatics roster to join the Chemistry Olympiad team, choosing the long horizon over immediate attachment.",
    "Arriving at FPT University Ho Chi Minh City in September 2024—on an intense three-semester-per-year calendar and inside its twelve-year-old F-Code technical club—dropped me straight into the first wave of ChatGPT and Cursor IDE. Rather than surrendering thought to autocomplete, I built a habit of letting the AI agent attempt even tiny bugs I already knew how to fix, tracing its reasoning step by step until I caught its smallest blind spots and turned prompt discipline into reliable workflows often costing $0.",
    "That discipline carried me through three consecutive seasons of the Software Engineering Agile League (SEAL), hosted by the Software Engineering Department and Student Affairs Office (CTSV) at FPT University HCMC. On 01–02/11/2025 (Fall 2025, \"AI Agents for Software Innovation\"), Team UNDERATE won 3rd Place (Top 3 Finalist) in Agile QA with SEAL Underrate (Next.js, Playwright, and three schema-locked agents). Spring 2026 (11–12/04/2026, \"Mastering Domain-Specific AI RAG Systems\") narrowed focus to an internal employee AI chatbot strictly constrained to verified company documents via RAG; Summer 2026 (15–16/08/2026, \"AI-Driven Smart Operations: Turning Real-Time IoT Data into Intelligent Actions\") streamed MQTT telemetry from six factory devices into self-healing agents whose every suggestion must pass a deterministic SafetyShield before any actuator moves, earning three-season SEAL completion honors. Between them, SmartRoute—forecasting 9,841 Ho Chi Minh City segments at 97.78% XGBoost accuracy and 60 FPS—took 3rd Place at WebDev Adventure (05/2026), and in 11/2026 I rebuilt it into a live Thu Duc GIS command center on React 19, Leaflet, and FastAPI WebSockets.",
    "Those two unrewarded hackathons forged what mattered next: mentoring Giong Ong To High School students on ChiChan (01/2026 – 10/2026), grounding adolescent health and online-safety guidance—Vietnamese Penal Code Art. 170 and the National Child Protection Helpline 111 among it—in 768-dim pgvector RAG while shaping Gemini SSE agents into empathetic personas teenagers trust. Every Monday and Wednesday of Bright Summer (08/2026) at Binh Tho Center (26a Street 13, Thu Duc), F-Code × SiTiGroup volunteers brought that care to children, closing the summer gala with KOON, a Live2D riddle host, and Tìm Nắng, a 2–6-team AI vision race that needed no human referee. That affectionate, warmhearted instinct to help wherever needed holds steady away from screens too—across lunar full-moon temple kitchens (01/2022 – Present) and mobile militia holiday patrols (04/2025 – Present).",
    "Today, backed by seven completed Coursera Specializations across Software Engineering (HKUST), UX Research and Web Design (Michigan), Java OOP (Duke & UC San Diego), Generative AI (IBM), and Academic Inquiry (Sydney), I am making my clearest pivot yet: walking away from the habit of shipping a working screen at any price while leaving a chaotic battlefield behind the scenes—and committing instead to clean boundaries, honest abstractions, and durable systems a real team can trust.",
  ],
  awwwardsHeading: "7X COURSERA",
  awwwardsCopy:
    "Seven completed Coursera Specializations anchoring competition velocity in software engineering discipline, UX research, Java OOP, and applied generative AI.",
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "tl-dvt-hs",
    period: "09/2021 – 05/2024",
    title: "Duong Van Thi High School (Cohort #3)",
    context:
      "Entered the third graduating cohort of a newly built public high school in Thu Duc City, joining its Competitive Informatics squad while campus traditions were still taking shape.",
    category: "education",
  },
  {
    id: "tl-web-spark",
    period: "01/2022 – 05/2022",
    title: "Self-Taught Web Curiosity",
    context:
      "Grade 10 Term 2 post-COVID return: learned HTML, CSS, and JavaScript independently, dissecting and reshaping ReactJS, Tailwind CSS, AngularJS, and Bootstrap templates to see how software breathed.",
    category: "engineering",
  },
  {
    id: "tl-stem-club",
    period: "01/2022 – 05/2023",
    title: "Inaugural STEM/STEAM Co-Founder",
    context:
      "Entrusted by our Informatics teacher to co-found the young school's very first STEM/STEAM club, coaching teammates into citywide robotics and autonomous-vehicle contests for over a year.",
    highlight: "Co-Founder",
    category: "community",
  },
  {
    id: "tl-temple-kitchen",
    period: "01/2022 – Present",
    title: "Temple Kitchen Volunteering",
    context:
      "Joining friends, monks, and local donors on lunar full moons and major holidays to cook and serve free meals across the community—keeping care tangible away from keyboards.",
    category: "community",
  },
  {
    id: "tl-thuduc-olympiad",
    period: "06/2022",
    title: "Thu Duc City Youth Informatics",
    context:
      "Won district algorithmic podium at age sixteen representing newly founded Duong Van Thi High School—proving computer science fundamentals matched late-night UI curiosity.",
    highlight: "2nd Prize",
    category: "award",
  },
  {
    id: "tl-chem-pivot",
    period: "09/2023 – 05/2024",
    title: "Grade 12 Chemistry Olympiad Pivot",
    context:
      "Stepped off the Informatics squad I loved to join the Chemistry Olympiad team when admissions excluded Informatics—choosing long-term horizon over short-term attachment.",
    highlight: "Heart vs. Horizon",
    category: "education",
  },
  {
    id: "tl-fptu-se",
    period: "09/2024 – 12/2028",
    title: "FPT University HCMC — B.Eng. SE",
    context:
      "Began Software Engineering at eighteen on FPT's relentless three-semester-per-year Fall-Spring-Summer calendar (expected graduation 12/2028).",
    highlight: "3 Terms / Yr",
    category: "education",
  },
  {
    id: "tl-fcode",
    period: "09/2024 – Present",
    title: "F-Code Technical Club",
    context:
      "Found peer builders inside FPT University's twelve-year-old student tech club—growing through late-night reviews, technical sharing, and community engineering builds.",
    category: "community",
  },
  {
    id: "tl-ai-craft",
    period: "09/2024 – 11/2026",
    title: "Wave 1 AI & $0 Cost Discipline",
    context:
      "Early ChatGPT and Cursor IDE adopter: even on bugs I already knew how to fix, I let agents attempt them first to reverse-engineer their blind spots—building reliable workflows near $0 spend.",
    category: "engineering",
  },
  {
    id: "tl-militia",
    period: "04/2025 – Present",
    title: "Local Mobile Militia",
    context:
      "Standing neighborhood holiday security patrols while others rest, assisting residents in need, and forging physical stamina and ironclad discipline outside screens.",
    highlight: "Civic Duty",
    category: "community",
  },
  {
    id: "tl-seal-fall",
    period: "01–02/11/2025",
    title: "SEAL Fall 2025 · Agile QA (Team UNDERATE)",
    context:
      "Opened a three-season Software Engineering Agile League (SEAL) streak hosted by FPTU HCMC's SE Dept & CTSV (theme: \"AI Agents for Software Innovation\")—leading Team UNDERATE's Next.js + Playwright multi-agent QA auditor (SEAL Underrate) to 3rd Place (Top 3 Finalist).",
    highlight: "Top 3 / 3rd",
    category: "award",
  },
  {
    id: "tl-seal-sprints",
    period: "11–12/04 & 15–16/08/2026",
    title: "SEAL Spring & Summer · RAG × IoT",
    context:
      "Spring 2026 (11–12/04/2026, \"Mastering Domain-Specific AI RAG Systems\") built an internal employee AI chatbot strictly constrained to verified company documents via RAG; Summer 2026 (15–16/08/2026, \"AI-Driven Smart Operations: Turning Real-Time IoT Data into Intelligent Actions\") streamed MQTT telemetry from six factory devices into self-healing agents gated by a deterministic SafetyShield—honored at Summer 2026 for completing all three consecutive SEAL seasons.",
    highlight: "3-Season Streak",
    category: "engineering",
  },
  {
    id: "tl-chichan-mentor",
    period: "01/2026 – 10/2026",
    title: "Technical Mentor · ChiChan",
    context:
      "Crystallized SEAL RAG & agent lessons into mentoring Giong Ong To High School students on 768-dim pgvector RAG grounded in adolescent health, Penal Code Art. 170 & Helpline 111 guidance, plus Gemini SSE personas teens trust.",
    highlight: "Tech Mentor",
    category: "community",
  },
  {
    id: "tl-webdev-adventure",
    period: "05/2026",
    title: "WebDev Adventure · UIT VNU-HCM",
    context:
      "Co-built SmartRoute predicting urban gridlock +15/+30/+60 minutes ahead across 9,841 Ho Chi Minh City segments at 97.78% XGBoost accuracy; rebuilt it in 11/2026 as a live TomTom GIS command center.",
    highlight: "3rd Place",
    category: "award",
  },
  {
    id: "tl-bright-summer",
    period: "03–12/08/2026",
    title: "Bright Summer (Trao Em Sac Ha)",
    context:
      "Joined F-Code × SiTiGroup every Monday & Wednesday at Binh Tho Center (26a Street 13, Thu Duc) across 3 volunteer phases—closing the summer gala with a Live2D riddle host and a 2–6-team AI vision race.",
    category: "community",
  },
  {
    id: "tl-system-thinking",
    period: "11/2026 – Present",
    title: "System Thinking Maturity",
    context:
      "Stepping intentionally away from shipping a working screen at any price while leaving chaos behind—toward clean abstractions, honest boundaries, and scalable systems teams trust.",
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
    focus: "User research, usability testing & interaction design",
  },
  {
    id: "cert-hkust-se",
    date: "07/2026",
    title: "Software Engineering Specialization",
    issuer: "The Hong Kong University of Science and Technology",
    focus: "Software architecture, lifecycle modeling & testing",
  },
  {
    id: "cert-ibm-genai-fund",
    date: "06/2026",
    title: "Generative AI Fundamentals Specialization",
    issuer: "IBM",
    focus: "LLM mechanics, prompt reliability & applied AI workflows",
  },
  {
    id: "cert-ibm-genai-exec",
    date: "05/2026",
    title: "Generative AI for Executives and Business Leaders Specialization",
    issuer: "IBM",
    focus: "AI product viability, governance & operational impact",
  },
  {
    id: "cert-duke-java",
    date: "01/2026",
    title: "Object Oriented Programming in Java Specialization",
    issuer: "Duke University & UC San Diego",
    focus: "OOP architecture, data structures & clean Java design",
  },
  {
    id: "cert-umich-web",
    date: "09/2025",
    title:
      "Web Design for Everybody: Basics of Web Development & Coding Specialization",
    issuer: "University of Michigan",
    focus: "Semantic HTML, accessible CSS & responsive web fundamentals",
  },
  {
    id: "cert-usyd-acad",
    date: "05/2025",
    title: "Academic Skills for University Success Specialization",
    issuer: "The University of Sydney",
    focus: "Critical inquiry, structured research & technical communication",
  },
];

export const CONTACT_CONTENT: ContactContentData = {
  title: "Contact",
  tags: [
    "/Full-Stack",
    "/System Thinking",
    "/Applied AI",
    "/Ho Chi Minh City",
  ],
  introCopy:
    "Hiring a software engineering intern, shaping a full-stack or applied-AI product, or simply care about systems built to endure—leave a note.",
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
        "Role, system challenge, timeline, or anything on your mind...",
      type: "textarea",
    },
  ],
  submitLabel: "Prepare Message",
  successMessage:
    "Your note is ready to fly. Send it straight to damletuananh123@gmail.com, or find my work on GitHub and LinkedIn anytime.",
};
