import type { AboutContentData, CertificationItem, TimelineEvent } from "@/types";

export const ABOUT_CONTENT: AboutContentData = {
  title: "About",
  headerSplit: { left: "TUAN", right: "ANH" },
  headerCenterNote:
    "Software Engineering student at FPT University HCMC. I build web apps, practical AI tools, and software easy to keep healthy.",
  tags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/Ho Chi Minh City",
  ],
  introParagraph:
    "I was born in June 2006, the Year of the Dog, which is how my family gave me the nickname \"Cún\" and why the little dog emblem lives on this site. I study Software Engineering at FPT University in Ho Chi Minh City (09/2024 – 12/2028) and try to build software with the same steady patience offline and online.",
  sinceHeadline:
    "I started by copying and tweaking webpage templates after lockdown. Now I care most about clear structure, readable code, and software teammates can trust months later.",
  bodyParagraphs: [
    "At home my parents called me \"Cún,\" and most teachers knew me as a quiet, polite kid who asked a lot of questions. When high school classes reopened in Thu Duc after COVID-19 in early 2022, during Duong Van Thi High School's third cohort, I started teaching myself frontend basics. Back then I didn't understand much theory. I simply copied HTML, CSS, JavaScript, React, Tailwind, Angular, and Bootstrap templates I liked and edited lines until the layout changed. In June 2022, at sixteen, winning 2nd Prize at the Thu Duc City Youth Informatics Olympiad turned that tinkering into real problem-solving.",
    "Seeing that a few of us enjoyed building things, our IT teacher trusted us to start the school's first STEM/STEAM club. For over a year across Grades 10 and 11 (2021–2023), we organized teammates and took students to city robotics and self-driving car contests to put a young school on the map. Grade 12 brought a harder call. Even though I loved coding, Informatics did not count toward core university admission scores at the time, so I left the Informatics squad and moved to the Chemistry Olympiad team. Giving up what I enjoyed wasn't easy, but keeping the bigger goal first got me here.",
    "Entering FPT University HCMC in September 2024 on a fast three-term-a-year calendar lined up right with the first wave of ChatGPT and Cursor. I used them constantly, though with one odd habit: even on small bugs I already knew how to fix, I still let the AI try first just to watch how it reasoned. Tracing where it went wrong helped me build better prompts and trim side-project API costs down to $0 in plenty of cases. Joining F-Code, the campus's 12-year-old technical club, also gave me upperclassmen and peers to trade honest code reviews with.",
    "With Team UNDERATE, I competed in three consecutive seasons of FPTU's SEAL Hackathon, organized by the SE Department and CTSV. In Fall 2025 (01–02/11/2025), our visual website checker took 3rd Place (Top 3) by inspecting actual phone and desktop screenshots instead of letting AI guess from raw code. In Spring 2026 (11–12/04/2026), we locked an internal employee Q&A bot strictly to verified company manuals; in Summer 2026 (15–16/08/2026), we wired live factory sensor streams into safety guards where AI suggests actions and operators approve switches. Earlier in May 2026, SmartRoute, which predicts city congestion 15 to 60 minutes early across nearly 10,000 HCMC streets, won 3rd Place at UIT's WebDev Adventure before I rebuilt it cleanly for Thu Duc in November 2026.",
    "Spring and Summer SEAL didn't put us back on the podium, yet those builds fed straight into what came next. From January to October 2026, I mentored Giong Ong To High School students on ChiChan for the national science contest, building caring AI characters grounded in verified youth health guidelines, Penal Code Article 170, and Helpline 111. That summer (03–12/08/2026), volunteering with F-Code and SiTiGroup for \"Trao Em Sắc Hạ\" at Binh Tho Center (26a Street 13, Thu Duc) meant building voice and webcam AI games kids could play together on stage. Offline, I still help friends cook free temple meals on full moons (2022–Present) and stand holiday shifts with the local mobile militia (04/2025–Present).",
    "Outside projects, I completed seven Coursera Specializations spanning Software Engineering (HKUST), UX Research and Web Design (Michigan), Java (Duke and UC San Diego), Generative AI (IBM), and Academic Skills (Sydney). Entering late 2026, my goal is straightforward: stop stopping at screens that barely hold together on demo day, and design clean structure and shared logic that teammates can easily maintain as systems grow.",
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
      "After COVID-19 lockdowns in Grade 10 Term 2, taught myself HTML, CSS, and JavaScript by copying and editing React, Tailwind, Angular, and Bootstrap templates to see how pages worked.",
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
      "Helping friends, monks, and local donors on lunar full moons and major holidays to prepare free community meals offline.",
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
      "Left the coding team I loved to join the Chemistry Olympiad squad when Informatics wasn't counted for core university admission, putting long-term goals first.",
    highlight: "Practical Call",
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
      "Joined FPT University's oldest student tech club (12 years running) to trade code reviews, build shared projects, and volunteer in community drives.",
    category: "community",
  },
  {
    id: "tl-ai-craft",
    period: "2024 – 2026",
    title: "Early AI Tools & $0 Cost Discipline",
    context:
      "Tested ChatGPT and Cursor even on tiny bugs I already knew how to fix, studying their reasoning to build dependable workflows that often cost $0.",
    category: "engineering",
  },
  {
    id: "tl-militia",
    period: "04/2025 – Present",
    title: "Local Mobile Militia",
    context:
      "Standing neighborhood security shifts during public holidays while others rest and helping local residents, building stamina and steady discipline.",
    highlight: "Civic Duty",
    category: "community",
  },
  {
    id: "tl-seal-fall",
    period: "01–02/11/2025",
    title: "SEAL Fall 2025 · Website QA (Team UNDERATE)",
    context:
      "Opened a three-season SEAL Hackathon streak hosted by FPTU HCMC's SE Dept & CTSV (theme: \"AI Agents for Software Innovation\"), taking Team UNDERATE's visual website checker to 3rd Place (Top 3).",
    highlight: "Top 3 / 3rd",
    category: "award",
  },
  {
    id: "tl-seal-sprints",
    period: "11–12/04 & 15–16/08/2026",
    title: "SEAL Spring & Summer · Safe AI & Factory IoT",
    context:
      "Spring 2026 built an employee Q&A assistant locked strictly to company manuals; Summer 2026 wired live factory sensors into safety guards where AI suggests actions and operators stay in control, earning three-season SEAL honors.",
    highlight: "3-Season Streak",
    category: "engineering",
  },
  {
    id: "tl-chichan-mentor",
    period: "01/2026 – 10/2026",
    title: "Technical Mentor · ChiChan",
    context:
      "Applied lessons from SEAL to mentor Giong Ong To High School students for the national science contest, grounding youth health guidance inside caring AI characters teens can trust.",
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
      "Volunteered with F-Code × SiTiGroup every Monday and Wednesday at Binh Tho Center (26a Street 13, Thu Duc) across 3 phases, closing with voice and webcam AI games for local kids.",
    category: "community",
  },
  {
    id: "tl-system-thinking",
    period: "Late 2026 – Present",
    title: "Focus on Clean Structure",
    context:
      "Moved past quick \"make it work on screen\" habits toward clear folder structure, readable code, and dependable systems easy to maintain over time.",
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
