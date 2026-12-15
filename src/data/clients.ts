import type { ClientRow, ServiceItem } from "@/types";

export const CLIENTS: ClientRow[] = [
  {
    id: "m-webdev",
    name: "WebDev Adventure · 3rd Place",
    category: "3d",
    year: "05/2026",
    featured: true,
    tooltipLabel: "National Track · UIT VNU-HCM",
    tooltipNote:
      "Won 3rd Place with SmartRoute, predicting Ho Chi Minh City traffic 15–60 minutes early across nearly 10,000 roads at ~98% accuracy, then rebuilt it live in 11/2026.",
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
    url: "https://github.com/damletuananh/fcode-siti-AI",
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
      "Helping cook free temple meals on full moons and holidays (2022–Now), plus night and holiday neighborhood patrols with the mobile militia (04/2025–Now).",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-frontend",
    number: "01",
    title: "Web Apps & Interactive Maps",
    description:
      "Clean, responsive pages and interactive maps built so visitors immediately follow what is on screen, whether on laptop or phone.",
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
      "Organized databases, payment checks, and clear backend rules so bookings, accounts, and live status updates stay accurate under load.",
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
      "AI helpers kept grounded in real documents and human approval rules, whether forecasting traffic or trimming API bills down near $0.",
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
      "Automated browser checks across phone and desktop views before launch, plus patient technical mentoring for high school teams shipping their own software.",
    items: [
      "Cross-Screen Visual Testing",
      "Predictable Error Handling",
      "Student Project Mentorship",
      "Community Tech Workshops",
    ],
  },
];
