// ============================================================
//  EDIT THIS FILE to update your whole portfolio.
//  Add a certificate  -> push an object into `certificates`
//  Add a project      -> push an object into `projects`
// ============================================================

export const profile = {
  fullName: "Muhammad Zul Fadli Shafiq bin Muhammad Jauhari Akan",
  monogram: "MZ", // shown in the nav bar logo and as the photo fallback
  roles: ["Software Engineer", "Flutter Developer", "Problem Solver", "Tech Volunteer"],
  tagline:
    "Software Engineering graduate who builds useful apps, fixes what breaks, and loves learning new tech.",
  location: "Sibu, Sarawak, Malaysia",
  email: "zulfadlibio@gmail.com",
  phone: "019-8278281",
  phoneLink: "+60198278281", // used for the tap-to-call link
  photo: "/profile.jpg",
  cv: "/cv.pdf",
  links: {
    github: "https://github.com/Simoyyy",
    linkedin: "https://www.linkedin.com/in/muhammad-zul-fadli-shafiq-9445b7277/",
  },
  about: [
    "I'm a Software Engineering graduate from Universiti Malaysia Sarawak (UNIMAS) with hands-on experience in software development, debugging and troubleshooting.",
    "I built HelpLink, a mobile app connecting donors and people in need, as my Final Year Project and kept improving it with my supervisor until it won a Silver Award at the Borneo International Technology Exposition (InTEX) 2026.",
    "Outside of code, I worked as an ICT volunteer at SUKMA Sarawak 2024, keeping live results and technical equipment running under pressure, and as an IT intern at UNIMAS where I designed surveys and analysed community research data.",
  ],
  languages: ["Bahasa Melayu (native)", "Iban (native)", "English (conversational)"],
};

export const stats = [
  { value: 1, suffix: "", label: "Silver Award", note: "Borneo InTEX 2026" },
  { value: 36, suffix: "", label: "Usability testers", note: "for HelpLink" },
  { value: 88.3, suffix: "%", label: "Rated it better", note: "than traditional methods" },
  { value: 2, suffix: "", label: "Real-world roles", note: "IT intern & ICT volunteer" },
];

export type Education = { school: string; place: string; programme: string; detail?: string; period: string; points: string[] };

export const educationList: Education[] = [
  {
    school: "Universiti Malaysia Sarawak (UNIMAS)",
    place: "Kota Samarahan, Sarawak",
    programme: "Bachelor of Software Engineering with Honours",
    detail: "Faculty of Computer Science and Information Technology",
    period: "Oct 2022 – Nov 2026",
    points: [
      "CGPA 3.22",
      "Dean's List (one semester)",
      "Coursework: Data Structure and Algorithms, Object Oriented Software Engineering, Database Concept and Design, Operating Systems, Communication and Computer Network, Web Application Development, Software Testing, Software Security Engineering",
    ],
  },
  {
    school: "Selangor Matriculation College",
    place: "Banting, Selangor",
    programme: "Life Sciences Stream",
    period: "Sep 2021 – May 2022",
    points: ["CGPA 3.17", "MUET Band 4.5"],
  },
  {
    school: "SMK Jalan Oya",
    place: "Sibu, Sarawak",
    programme: "Science stream, SPM",
    period: "Jan 2016 – Nov 2020",
    points: ["5A, 4C"],
  },
];

export type SkillGroup = { name: string; learning?: boolean; items: string[] };

export const skillGroups: SkillGroup[] = [
  { name: "Development", items: ["Flutter", "Dart", "Firebase", "Firestore", "SQL", "PHP", "Gemini AI", "Google Maps Platform", "Agile", "Debugging"] },
  { name: "Tools", items: ["Git & GitHub", "Visual Studio Code", "Figma", "Microsoft Office / Excel"] },
  { name: "IT Support", items: ["Troubleshooting", "Equipment setup", "Windows", "On-site support"] },
  { name: "Data & Research", items: ["Survey design", "Data collection", "Data analysis", "Reporting"] },
  { name: "Soft skills", items: ["Problem-solving", "Teamwork", "Communication", "Working under pressure", "Adaptability"] },
  { name: "Currently learning", learning: true, items: ["Networking (Cisco)", "PC hardware", "Microsoft 365 admin", "CCTV basics"] },
];

export type Project = {
  title: string;
  subtitle: string;
  year: string;
  award?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  image?: string; // e.g. "/helplink.png" in /public
};

export const projects: Project[] = [
  {
    title: "HelpLink",
    subtitle: "Mobile app connecting donors and people in need",
    year: "Oct 2025 – Nov 2026",
    award: "Silver Award, Borneo InTEX 2026",
    summary:
      "A humanitarian aid-matching app where beneficiaries post help requests (food, medical, education, transport, housing) and nearby donors respond safely, with chat, maps and AI-powered matching.",
    highlights: [
      "Real-time in-app chat, push notifications and request status tracking",
      "Location-based search with Google Maps and AI-powered smart matching (Gemini)",
      "SOS emergency request feature and IC verification for safety",
      "Requirements gathered through a questionnaire survey, built with Agile",
      "Identified and resolved bugs and technical issues throughout development and testing",
      "Usability tested with 36 users: 88.3% rated it better than traditional methods",
      "Continued developing with my supervisor after graduation to win Silver at Borneo InTEX 2026",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Firestore", "Gemini AI", "Google Maps", "Figma", "GitHub"],
    github: "", // TODO: https://github.com/Simoyyy/<repo-name> (make the repo public first)
    demo: "", // TODO: link to a demo video (YouTube unlisted)
    image: "", // TODO: "/helplink.png" (screenshot placed in /public)
  },
];

export type Experience = { role: string; org: string; place: string; period?: string; points: string[] };

export const experience: Experience[] = [
  {
    role: "ICT Volunteer, SUKMA Sarawak 2024 (Volleyball)",
    org: "WSL Sdn Bhd",
    place: "Sibu, Sarawak",
    period: "17 – 23 Aug 2024",
    points: [
      "Updated live match scores and results in the official results system, ensuring accurate and timely information for officials, teams and spectators",
      "Set up and configured technical equipment (laptops, displays and scoreboard system) at the competition venue",
      "Troubleshot hardware, software and connectivity issues on-site to keep event operations running smoothly",
      "Coordinated with officials and the technical team under time pressure during live competition days",
    ],
  },
  {
    role: "IT Intern",
    org: "Universiti Malaysia Sarawak (UNIMAS)",
    place: "Kota Samarahan, Sarawak",
    period: "10 Mar – 29 Aug 2025",
    points: [
      "Designed the survey questionnaire used to collect data for a university research project",
      "Conducted on-site surveys at Bau and engaged with local community members during fieldwork",
      "Organised, entered and managed survey data, ensuring accuracy and consistency for analysis",
      "Analysed survey data and presented insights and findings to support the research team's conclusions",
      "Collaborated with researchers and team members under supervision throughout the project",
    ],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  tags: string[]; // used by the filter buttons
  link?: string;
};

// ADD NEW CERTIFICATES HERE. Example:
// { title: "Networking Basics", issuer: "Cisco Networking Academy", year: "2026", tags: ["Networking"], link: "https://..." },
export const certificates: Certificate[] = [
  { title: "Silver Award, Borneo InTEX 2026", issuer: "Borneo International Technology Exposition (UNIMAS)", year: "2026", tags: ["Award"] },
];

// Shown as a roadmap so viewers see what you're working towards.
export const inProgress = ["Cisco IT Essentials", "Cisco Networking Basics", "Microsoft 365 Fundamentals (MS-900)"];
