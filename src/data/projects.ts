import type { AwardItem, ProjectItem } from "@/types";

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
      "Predicting Ho Chi Minh City traffic 15, 30, and 60 minutes ahead across nearly 10,000 streets so drivers spot bottlenecks early and pick clearer detours.",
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
    delaySecondary: 0.3,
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
          "Most navigation apps only turn red once you are already stuck behind brake lights. Built for the WebDev Adventure National Track (UIT – VNU-HCM, 05/2026), SmartRoute tried to answer a more useful question: what will road traffic look like 15, 30, or 60 minutes from now, and when or where can you bypass it?",
          "The city's historical traffic dataset fought back early. Records from 2020–2021 were missing speed figures on over 85% of entries, so our first baseline model only got it right about 1 in 4 times (24.6%).",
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
          "We filled missing street speeds with typical local averages, then trained the forecaster on daily rush-hour patterns, neighboring intersections, and recent traffic trends. Adding recent speed history alone lifted test accuracy from 43.4% to 95.8%, reaching 97.78% overall and holding 98.67% on streets the model had never seen before.",
          "Every trip score weighs travel time, current slowdowns, and upcoming jam risk. From VNU to Vo Van Ngan, sliding the forecast to +30 minutes spots heavy congestion forming along Hanoi Highway (+8.5 min delay) and points drivers toward Ring Road 2 via Kha Van Can to save 8 to 10 minutes.",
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
          "All 9,841 tracked city corridors glide cleanly on one live map layer. In 11/2026, I rebuilt the webdev-traffic-AI repository into a unified Thu Duc traffic monitor: a 15-minute polling schedule catches real bottlenecks averaging -38.5% speed and hitting -67% along Vo Van Ngan, spending just 960 updates a day under the 2,500 daily free cap.",
          "Instead of making drivers squint at dense charts on the move, a Vietnamese chat helper answers everyday questions like whether Vo Van Ngan will jam in 30 minutes and draws the detour right onto the map. SmartRoute won 3rd Place on the National Track alongside a student paper.",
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
          "Three straight FPTU SEAL seasons, from automated visual website checks (11/2025) to factory alert assistants guarded by human sign-off (08/2026).",
      },
      {
        type: "text",
        heading: "Three Seasons, Three Real-World Failures",
        paragraphs: [
          "Hosted across Fall 2025, Spring 2026, and Summer 2026 by FPT University HCMC's Software Engineering Department and Student Affairs Office (CTSV), SEAL gives student teams 48 hours to tackle messy problems where software often breaks unnoticed. Our team, UNDERATE, competed in all three seasons in a row.",
          "Season 1 tackled website quality checks. Checking every page layout by hand across laptops, tablets, and phones eats hours, while pasting raw HTML into an AI leads to fake visual bug reports because the model never sees the actual screen.",
          "By Season 3, the problem moved onto factory floors. Real sensor readings drift over time, packets arrive out of order, and faulty gauges can imitate breakdowns. Letting an autonomous AI flip industrial switches without oversight risks breaking real hardware.",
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
          "Fall 2025 opened with 3rd Place (Top 3 Finalist) on 01–02/11/2025. Summer 2026 shipped both a factory safety engine backed by 64 automated tests, five of them replaying real industrial cyber-attack records, and a live browser simulator where operators can test equipment faults.",
          "Spring and Summer didn't place on the podium. Completing all three seasons in a row did earn special organizer recognition at Summer 2026, and the habits we built there (check real screens, tie answers to verified documents, and require human sign-off on risky actions) carried straight into ChiChan and StorageHub later that year.",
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
      "Interactive voice and camera AI games built with F-Code × SiTiGroup volunteers for children in Thu Duc (08/2026).",
    featured: true,
    layoutStyle: 3,
    designCredit: "F-Code × SiTiGroup Volunteers · 26a Street 13, Thu Duc",
    liveUrl: "https://github.com/damletuananh/fcode-siti-AI",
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
          "From August 3–12, 2026, every Monday and Wednesday at Binh Tho Center (26a Street 13, Thu Duc), SiTiGroup ran \"Lớp Học Tình Thương Summer 2026: Trao Em Sắc Hạ,\" growing from fundraising and handmade crafts into a closing gala. Through F-Code, I built interactive AI screen games so the kids could test tech with their own hands.",
          "One stage constraint drove the entire design: no volunteer could stand in the middle clicking buttons for them. The kids talked and held everyday objects straight up to the laptop. In a loud hall full of excited voices, speech recognition mishears accents, replies had to use gentle \"dạ/thưa\" phrasing, and a two-second wait broke the room's energy.",
          "Venue Wi-Fi could also cut out mid-round, so the games needed offline fallbacks ready at all times.",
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
          "In KOON, an animated fox guides kids along a seven-riddle rainbow trail. Spoken guesses are cleaned carefully so natural phrasing works without sloppy accidents, keeping a wild guess like \"chicken\" from passing as \"lion.\" Correct hits play instant offline voice replies, while close guesses earn polite AI hints that keep the answer secret.",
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
          "Both games ran side by side at the gala. KOON paused naturally between story slides so the kids could cheer together, while Tìm Nắng ran six fast scavenger rounds calling live standings for two to six teams.",
          "Inputs lock briefly while checking so overlapping shouts never pile up, saved audio clips keep playing if venue internet drops, and simple backstage rescue buttons (accept, skip, replay) let a coordinator handle camera glitches without pausing the room.",
          "All that engineering prep paid off the moment kids crowded around the laptops, laughed at KOON's riddles, and asked if they could play another round before heading home.",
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
      "Mentoring Giong Ong To High School students on a youth health and online-safety platform grounded in verified guidance.",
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
          "Between January and October 2026, I mentored student researchers at Giong Ong To High School on ChiChan for a national youth science contest. Teenagers deal with hard questions about growing up, personal boundaries, and online pressure that many hesitate to ask parents, yet search engines serve noisy rumors and generic chatbots can invent unsafe advice.",
          "The team wanted four clear spaces: lessons, mastery quizzes, an anonymous forum, and five realistic practice chat rooms. Once we put it on free-tier cloud servers, everyday classroom use exposed real bottlenecks: long chats tied up shared database connections, classmates signing up together briefly stalled logins, and bulky PDF libraries slowed down every page load.",
          "We worked through each limit together so the students understood why the servers choked instead of rushing brittle patches before demo day.",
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
          "Community moderation catches disguised slang, odd spacing, and look-alike spellings across dozens of harmful patterns, while still protecting critical warning words like \"dụ dỗ\" (luring) so a teenager seeking help is never blocked.",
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
          "ChiChan is live at chichan.vercel.app with structured quiz rules (three attempts, a 15-minute cooldown, and an 80% pass mark) and lighter pages that load certificate PDF exporters only when tapped.",
          "Five distinct AI companions give difficult topics a calmer space to practice: Hoàng Nam on online strangers, Tuấn Anh on online blackmail (referencing Vietnam's Penal Code Article 170 and National Child Protection Helpline 111), Dr. Minh Trang on adolescent health, Bảo Khang on talking with parents, and Linh Chi on body-shaming support.",
          "Helping high school students bring SEAL safety habits into their own app, with answers cited back to verified guides that held up under tough questions from national contest judges, was the best part of those ten months.",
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
          "StorageHub started as a class UI proposal and grew in September 2026 into CargoDepot, a five-role, 29-screen system for self-storage bookings and warehouse shifts. Storage teams lose hours whenever the screen disagrees with the shelves: two customers pay deposits for the same bay seconds apart, staff mark a move-in Done before rent or signatures are settled, or expired holds keep rooms offline.",
          "Common shortcuts create new headaches. Holding a locker the moment someone clicks lets casual visitors freeze inventory, while loose file links risk leaking signed rental contracts.",
          "Renters, depot staff, and bank webhooks all needed to share one consistent timeline.",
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
          "We moved operating checks straight into the software so staff did not have to memorize edge cases during busy shifts. Dragging a move-in or move-out card to Done automatically bounces it back with a clear notice whenever rent is unpaid, a contract is unsigned, or inspection is incomplete.",
          "Door access codes stay hidden until payment and check-in clear, abandoned extensions expire cleanly, and checked-out units trigger mandatory cleaning before reopening, enforcing a 5,000 ₫ minimum deposit that clears bank transfer thresholds safely.",
          "Leading frontend development with An, Phuc, Nhat Huy, and Phu, I shipped nineteen updates spanning 3D unit picking, shift rosters, branch switching, and staff task boards.",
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
      "A visual drawing board built to make Ctrl+Z Undo and Ctrl+Y Redo reliable across drags, stale paths, and page refreshes.",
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
    delaySecondary: 0.3,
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
          "Everyone assumes Ctrl+Z works until they have to write it from scratch. In data-structure labs, history tracking usually stays buried inside plain terminal text, so I built a visual board where people place squares and circles, drag them around, and watch how Undo behaves.",
          "Testing it with a mouse turned up three small bugs fast. After undoing a move and making a fresh edit, old \"Redo\" steps stuck around to surprise users. Keeping unlimited history gradually filled server memory over time. Even clicking a shape without dragging it pushed zero-pixel moves onto the Undo stack.",
          "Each quirk seemed minor on its own, yet together they ruined what people expect Ctrl+Z to mean: undo one real action.",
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
          "Rather than saving heavy full copies of the board after every nudge, each action tracks only what changed (for example, adding a shape or storing its start and end position). History stays capped at 50 steps so fresh edits clear outdated Redo paths right away and the oldest entry drops once the limit is full.",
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
          "The whole backend fits inside six short Java files wired to standard keyboard shortcuts (Ctrl+Z and Ctrl+Y) for Add, Move, Undo, Redo, and Reset.",
          "Recording, undoing, and trimming steps stay instantaneous regardless of history length, while shape lookups scan a small list suited for a focused single canvas. Nothing extra is layered on top, keeping bugs simple to trace.",
          "Keeping the board down to squares, circles, and drag coordinates left nowhere for sloppy edge cases to hide, making it much easier to trust every line underneath.",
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
