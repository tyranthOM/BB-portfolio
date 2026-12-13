export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  category: "AI" | "Web" | "Systems";
  tag: string;
  role: string;
  dates: string;
  datesNote?: string;
  problem: string;
  solution: string;
  keyDecisions?: string;
  result: string;
  framing?: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  image?: string;
  videoUrl?: string;
  lightVideoUrl?: string;
  darkVideoUrl?: string;
  introUrl?: string;
  docPreview?: {
    subtitle: string;
    title: string;
    meta: string;
    href: string;
  };
  videoBadge?: string;
  windowTitle?: string;
  installCmd?: string;
  highlights?: string[];
  cliLines?: string[];
  skillsShown?: string[];
  note?: string;
}

export interface LeadershipExperience {
  period: string;
  role: string;
  organization: string;
  bullets: string[];
}

export interface CommercialBuild {
  id: string;
  title: string;
  client: string;
  engagementType: string;
  year: string;
  summary: string;
  impact?: string;
  stack: string[];
  liveUrl?: string;
  caseStudySlug?: string;
  status: "LIVE" | "PENDING_LINK";
  videoUrl?: string;
  lightVideoUrl?: string;
  darkVideoUrl?: string;
  windowTitle?: string;
  videoBadge?: string;
  cliLines?: string[];
}

export const PERSONAL_INFO = {
  name: "Om Bhalerao",
  fullName: "Om Kundalik Bhalerao",
  headline: "AI & Product Builder | Team Lead",
  tagline: "I build AI-powered products and lead the teams that ship them.",
  heroAsk: "Open to Summer 2027 internships in product, fintech and startup operations.",
  location: "Mumbai, India",
  email: "ombhalerao118@gmail.com", // [TODO: confirm primary email]
  github: "https://github.com/tyranthOM",
  linkedin: "https://www.linkedin.com/in/om-bhalerao-107466288",
  portfolioUrl: "https://bb-portfolio-alpha.vercel.app/",
  resumePdf: "/resume.pdf",
  aboutText:
    "I'm a B.Tech student in Electronics & Computer Science at SAKEC, Mumbai. I like turning messy real-world problems into working products. I led a six-person team that pitched an AI-driven AgriTech marketplace to the Biotech-KISAN Hub (DBT, Govt. of India), and I built and shipped a campus ordering app with live payments. I'm now focused on AI products, fintech and how startups are built and run.",
  funFact: "0 black coffees a day. 4 the night before an exam.",
  education: {
    institution: "Shah & Anchor Kutchhi Engineering College (SAKEC), Mumbai",
    degree: "B.Tech, Electronics & Computer Science Engineering",
    period: "Aug 2025 to Present",
    cgpa: "CGPA 8.5", // [TODO: confirm latest CGPA]
    yearSem: "Second Year", // [TODO: verify semester]
  },
  earlierHardwareNote:
    "Earlier work: Robotics and custom PCB builds, including an obstacle-avoiding robotic car and a fabricated automatic ceiling-light PCB.",
};

export const PROJECTS: Project[] = [
  {
    slug: "cafe-la-roche",
    title: "CAFE LA ROCHE",
    category: "Web",
    tag: "CAMPUS CANTEEN PLATFORM",
    oneLiner: "Order during lecture, pick up when it ends.",
    dates: "Jul 2025 to Sep 2025",
    role: "Full Stack Web Developer Intern, Partners Beverages and Solutions (Co-built with Ranjeet Epili and Mitansh Jambusariya)",
    problem:
      "Long lunchtime canteen queues eat into students' break time and cause the canteen to lose peak-hour sales.",
    solution:
      "Students order from their phones before a lecture ends and pick up on arrival. The kitchen sees live orders on its own screen with instant digital token generation.",
    keyDecisions:
      "Strict collegiate authentication (@sakec.ac.in), instant Razorpay digital token verification, and real-time kitchen WebSocket synchronization.",
    result:
      "Deployed live on the SAKEC campus network. Eliminates lunchtime queuing and enables direct kitchen order dispatch with instant digital token generation.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "WebSockets"],
    liveUrl: "https://larochecafe.in",
    githubUrl: "https://github.com/tyranthOM/la-roche-cafe",
    videoUrl: "https://la-roche-cafe-cms.vercel.app/promo.mp4",
    windowTitle: "laroche // cafe",
    videoBadge: "SOCKET.IO · MP4",
    installCmd: "git clone https://github.com/tyranthOM/la-roche-cafe.git",
    highlights: ["SAKEC SSO", "Razorpay tokens", "Live kitchen sync"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/la-roche-cafe.git",
      "$ npm run dev",
      "-> Campus storefront ready with @sakec.ac.in verification",
      "-> Kitchen Socket.IO screen synced for instant pickup tokens",
    ],
    featured: true,
  },
  {
    slug: "bridge-it",
    title: "Bridge IT",
    category: "AI",
    tag: "DBT Research Proposal & Paper",
    oneLiner:
      "Research document and economic model for an AgriTech marketplace protecting the farmer's minimum price floor.",
    dates: "Jan 2025 to Apr 2025",
    role: "Team Lead & Research Curator (6-member team across platform architecture, research paper, and field outreach)",
    problem:
      "Farmers sell through intermediaries who distort prices, while industrial buyers lack direct verified farm-gate sourcing.",
    solution:
      "Authored a formal research proposal and technical specification for a dual-portal marketplace with a bounded AI negotiation agent and multilingual support.",
    keyDecisions:
      "Protected minimum price floor defined formally as cultivation cost plus a 20-30% fair-return margin enforced as a hard constraint.",
    result:
      "Research proposal paper submitted to the Biotech-KISAN Hub (DBT, Govt. of India) covering 12 agricultural supply chains, cost-plus-margin logic, and rollout phases.",
    stack: ["Research Paper", "Python", "DBT Biotech-KISAN"],
    githubUrl: "https://github.com/tyranthOM/Bridge-IT",
    windowTitle: "bridge // paper",
    videoBadge: "RESEARCH DOC",
    installCmd: "git clone https://github.com/tyranthOM/Bridge-IT.git",
    highlights: ["Govt. Research Paper", "DBT Biotech-KISAN", "12 supply chains"],
    docPreview: {
      subtitle: "DBT Biotech-KISAN Research Document",
      title: "Bridge IT: Restructuring Rural Economics",
      meta: "Submitted Proposal Paper · 12 Supply Chains · Hard Margin Constraint",
      href: "/projects/bridge-it#dbt-paper",
    },
    cliLines: [
      "$ git clone https://github.com/tyranthOM/Bridge-IT.git",
      "-> Research Proposal: Govt. of India DBT Biotech-KISAN Hub",
      "-> Protected floor formula: cost + 20-30% fair margin",
      "-> Full paper readable at /projects/bridge-it#dbt-paper",
    ],
    featured: true,
  },
  {
    slug: "iloveswap",
    title: "iLoveSwap",
    category: "Web",
    tag: "Document Intelligence & CLI",
    oneLiner:
      "Automated document bifurcator and identity engine parsing PDF and Word XML in-browser.",
    dates: "2025",
    role: "Creator & Lead Developer",
    problem:
      "Manual multi-page report formatting, academic metadata sanitation, and student tag replacements require tedious repetitive editing across separate PDF and DOCX files.",
    solution:
      "Engineered an in-browser document processing engine with dual web and Chromium Extension targets. Features semantic section chunking, direct Word XML in-place modification, WinAnsi font sanitization, and batch ZIP export.",
    keyDecisions:
      "100% client-side zero-server architecture via WebAssembly, PDF.js, and JSZip to eliminate file privacy concerns, latency, and cloud hosting costs.",
    result:
      "Eliminates manual re-typing and layout corruption across multi-document submissions with 1-click batch profile swapping.",
    skillsShown: ["PDF.js & WebAssembly", "Word XML Parsing", "Chromium Extension V3", "Client-Side Processing"],
    stack: ["React", "TypeScript", "PDF.js", "Chrome Extension V3", "JSZip"],
    liveUrl: "https://scamyyy.vercel.app/",
    githubUrl: "https://github.com/tyranthOM/scamyyy",
    videoUrl: "/videos/iloveswap-light.mp4",
    lightVideoUrl: "/videos/iloveswap-light.mp4",
    darkVideoUrl: "/videos/iloveswap-dark.mp4",
    introUrl: "https://scamyyy.vercel.app/intro",
    windowTitle: "iloveswap // demo",
    videoBadge: "WASM · MP4",
    installCmd: "git clone https://github.com/tyranthOM/scamyyy.git",
    highlights: ["100% client-side", "no server calls", "OpenXML (.docx)"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/scamyyy.git",
      "$ npm run dev",
      "-> PDF.js + OpenXML worker initialized locally",
      "-> Interactive intro live at scamyyy.vercel.app/intro",
    ],
    featured: true,
  },
  {
    slug: "aegis-match",
    title: "Aegis-Match",
    category: "Systems",
    tag: "Fintech Infrastructure",
    oneLiner: "C++20 matching engine showing how markets work under the hood.",
    dates: "2025",
    role: "Systems Developer",
    problem:
      "Financial exchanges demand deterministic, sub-microsecond order execution without garbage collection stalls or runtime heap contention.",
    solution:
      "Price-time priority matching, lock-free ring buffers, cache-aligned price ladder, zero heap allocation in the hot path, and FIX 4.4 parser.",
    result: "380ns P99 order-matching latency [VERIFY: benchmark method and hardware in README].",
    framing: "Fintech engineering depth. A supporting project showcasing systems rigor.",
    stack: ["C++20", "POSIX Sockets", "FIX 4.4"],
    githubUrl: "https://github.com/tyranthOM/aegis-engine",
    windowTitle: "aegis // match",
    videoBadge: "C++20 · FIX 4.4",
    installCmd: "git clone https://github.com/tyranthOM/aegis-engine.git",
    highlights: ["Zero heap hot path", "Lock-free ring", "FIX 4.4 parser"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/aegis-engine.git",
      "$ g++ -std=c++20 -O3 main.cpp -o aegis",
      "-> Cache-aligned price ladder initialized",
      "-> Deterministic price-time order matching online",
    ],
    featured: false,
  },
  {
    slug: "krypton-kv",
    title: "Krypton-KV",
    category: "Systems",
    tag: "Storage Engine",
    oneLiner:
      "Crash-resilient single-node C++20 LSM-tree storage engine with CRC32 WAL, XPRESS compression, and KST2 blocked SSTables.",
    dates: "2026",
    role: "Systems Developer",
    problem:
      "Embedded ledger workloads need high batched ingestion throughput while guaranteeing zero silent corruption or lost acknowledged batches across sudden process termination.",
    solution:
      "Built a single-node C++20 engine with a CRC32-checksummed WAL (with XPRESS compression for batches >= 4 KiB), an arena-allocated SkipList memtable with tail pointers, and 32 KiB blocked KST2 SSTables with persisted 7-probe Bloom filters.",
    keyDecisions:
      "Forces fflush + _commit before publishing writes to memory, truncates torn WAL tails via _chsize_s while failing closed on corrupt complete frames, and runs SSTable block validation in parallel with WAL replay via std::async.",
    result:
      "Sustained 322,326 entries/s median throughput (2.39x over 134,675 baseline) in 256-entry batches and 15.762 ms median crash recovery (-91.6% from 188.500 ms) across 5 kill trials verifying all 65,536 rows.",
    stack: ["C++20", "WAL + CRC32", "XPRESS", "Arena SkipList", "KST2 SSTables", "Bloom Filters"],
    liveUrl: "https://krypton-kv.vercel.app",
    githubUrl: "https://github.com/tyranthOM/krypton-kv",
    videoUrl: "https://krypton-kv.vercel.app/promo.mp4",
    windowTitle: "krypton // kv",
    videoBadge: "C++20 · MP4",
    installCmd: "git clone https://github.com/tyranthOM/krypton-kv.git",
    highlights: ["CRC32 WAL", "322,326 entries/s", "Win32 + POSIX"],
    cliLines: [
      "$ g++ -std=c++20 -O2 -DNDEBUG main.cpp -lz -o krypton",
      "$ ./krypton put ledger txn-0001 \"USD 42.50\"",
      "$ ./krypton get ledger txn-0001",
      "USD 42.50",
    ],
    featured: false,
  },
  {
    slug: "commitor",
    title: "Commitor",
    category: "Systems",
    tag: "Git Automation Tool",
    oneLiner: "Python tool that schedules and automates git commits at set times.",
    dates: "2025",
    role: "Author",
    problem:
      "Manual timestamp synchronization and repetitive commit dispatching across scheduled development tasks.",
    solution:
      "Automates git repository workflows and scheduled commits using Python scripting and the GitHub API.",
    result:
      "Lightweight CLI utility demonstrating scripting, task scheduling, and direct integration with git internals.",
    skillsShown: ["Scripting", "Scheduling", "Git & GitHub APIs"],
    stack: ["Python", "Git API", "Automation CLI"],
    githubUrl: "https://github.com/tyranthOM/commitor",
    windowTitle: "commitor // cli",
    videoBadge: "PYTHON · GIT",
    installCmd: "git clone https://github.com/tyranthOM/commitor.git",
    highlights: ["Python CLI", "GitHub API", "Scheduled tasks"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/commitor.git",
      "$ python commitor.py --schedule",
      "-> Queued scheduled git dispatch via GitHub API",
    ],
    featured: false,
  },
  {
    slug: "echoes-of-india",
    title: "Echoes of India",
    category: "AI",
    tag: "AI Acoustic Revival",
    oneLiner:
      "Digital museum and Web Audio physical modeling platform reconstructing rare Indian historical instruments.",
    dates: "2026",
    role: "Full-Stack & Audio Systems",
    problem:
      "Rare and near-extinct Indian musical instruments remain confined to museum displays or classical treatises without accessible interactive sound.",
    solution:
      "Pairs a FastAPI vision and RAG service grounded in classical treatises with a React 19 studio and Web Audio procedural synthesis engine.",
    result:
      "Interactive cultural archive, virtual play studio, falling-tile rhythm mode, and live demo player deployed on Vercel.",
    skillsShown: ["Web Audio DSP", "FastAPI & React", "Treatise RAG"],
    stack: ["React 19", "TypeScript", "Vite", "FastAPI", "Web Audio API"],
    githubUrl: "https://github.com/ranjeet-e/echoes-from-india",
    liveUrl: "https://echoes-from-india.vercel.app",
    videoUrl: "https://echoes-of-india-sigma.vercel.app/promo.mp4",
    windowTitle: "echoes // india",
    videoBadge: "WEB AUDIO · MP4",
    installCmd: "git clone https://github.com/ranjeet-e/echoes-from-india.git",
    highlights: ["Physical DSP", "Treatise RAG", "React 19 + FastAPI"],
    cliLines: [
      "$ git clone https://github.com/ranjeet-e/echoes-from-india.git",
      "$ ./start.sh",
      "-> FastAPI Vision & RAG backend online on :8000",
      "-> Web Audio Virtual Play Studio live on :3000",
    ],
    featured: false,
  },
  {
    slug: "lokl-bite",
    title: "LOKL BITE",
    category: "Web",
    tag: "Hyperlocal Kitchen Directory",
    oneLiner:
      "Hyperlocal discovery storefront connecting diners with nearby regional kitchens and curated menu highlights.",
    dates: "2026",
    role: "Frontend Developer",
    problem:
      "Neighborhood kitchens and regional food makers lack lightweight web storefronts focused on fast menu browsing.",
    solution:
      "Built a responsive web interface with structured discovery sections, custom branding, interactive demo playback, and legal compliance pages.",
    result:
      "Public web application deployed and accessible directly without authentication.",
    skillsShown: ["UI Architecture", "Motion Graphics", "Web Deployment"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://lokl-bite.vercel.app",
    videoUrl: "https://lokl-bite.vercel.app/promo.mp4",
    windowTitle: "lokl // bite",
    videoBadge: "HYPERLOCAL · MP4",
    installCmd: "https://lokl-bite.vercel.app",
    highlights: ["Regional kitchens", "Custom logo & video", "Public deploy"],
    cliLines: [
      "$ curl -sI https://lokl-bite.vercel.app",
      "HTTP/2 200",
      "-> Discovery storefront & full-audio video demo ready",
    ],
    featured: false,
  },
  {
    slug: "measure-vault",
    title: "Measure Vault",
    category: "Web",
    tag: "Personal Sizing Vault",
    oneLiner:
      "Privacy-first body measurement tracker for storing tailored garment dimensions across outfits and time.",
    dates: "2026",
    role: "Author",
    problem:
      "Keeping accurate tailoring and garment measurements across different cuts and fit notes is error-prone in plain notes.",
    solution:
      "Designed a dedicated measurement vault web application with structured sizing profiles, interactive demo intro, and clean navigation.",
    result:
      "Live web tool for recording and reviewing personal sizing data with static verification.",
    skillsShown: ["State Modeling", "Clean UI", "Product Design"],
    stack: ["TypeScript", "React", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/tyranthOM/body-measurement-vault",
    liveUrl: "https://measure-vault.vercel.app",
    videoUrl: "https://measure-vault.vercel.app/promo.mp4",
    windowTitle: "measure // vault",
    videoBadge: "TYPESCRIPT · MP4",
    installCmd: "git clone https://github.com/tyranthOM/body-measurement-vault.git",
    highlights: ["Sizing profiles", "Garment notes", "Static verified"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/body-measurement-vault.git",
      "$ npm run build && npm run dev",
      "-> Personal tailoring & sizing vault initialized",
    ],
    featured: false,
  },
  {
    slug: "reimbersment",
    title: "Reimbersment",
    category: "Web",
    tag: "Token-Shared Expense Ledger",
    oneLiner:
      "Collaborative expense and reimbursement tracker using token-based sharing links without heavy account onboarding.",
    dates: "2026",
    role: "Author",
    problem:
      "Small teams and project groups need a straightforward way to log receipts and settle reimbursements via shareable links.",
    solution:
      "Implemented a structured expense ledger interface with share-token workflows, interactive product intro, and responsive tables.",
    result:
      "Publicly hosted reimbursement ledger built for frictionless review and settlement tracking.",
    skillsShown: ["Workflow Design", "Frontend Engineering", "Data Tables"],
    stack: ["TypeScript", "React", "Vite", "Vercel"],
    githubUrl: "https://github.com/tyranthOM/reimbersment",
    liveUrl: "https://reimbersment.vercel.app",
    videoUrl: "https://reimbersment.vercel.app/promo.mp4",
    windowTitle: "reimbersment // ledger",
    videoBadge: "LEDGER · MP4",
    installCmd: "git clone https://github.com/tyranthOM/reimbersment.git",
    highlights: ["Token sharing", "Expense tables", "Zero onboarding"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/reimbersment.git",
      "$ npm run dev",
      "-> Share-token settlement ledger ready",
    ],
    featured: false,
  },
  {
    slug: "stickodu",
    title: "Stickodu",
    category: "Web",
    tag: "Peer-to-Peer 3D Game",
    oneLiner:
      "Browser-based 3D stick-fighter arena powered by WebGL rendering and peer-to-peer multiplayer networking.",
    dates: "2026",
    role: "Creator",
    problem:
      "Browser multiplayer action games often require heavy dedicated game servers just to host casual two-player matches.",
    solution:
      "Built a real-time 3D stick combat experience running directly in the browser with peer-to-peer session sync and an integrated demo intro.",
    result:
      "Zero-install playable web game accessible from a single public URL.",
    skillsShown: ["3D Web Graphics", "P2P Multiplayer", "Real-Time Loop"],
    stack: ["Three.js", "WebRTC", "JavaScript", "HTML5"],
    githubUrl: "https://github.com/tyranthOM/Stickbrawl",
    liveUrl: "https://stickbrawl-chi.vercel.app",
    videoUrl: "https://stickbrawl-chi.vercel.app/promo.mp4",
    windowTitle: "stickodu // 3d",
    videoBadge: "THREE.JS · MP4",
    installCmd: "git clone https://github.com/tyranthOM/Stickbrawl.git",
    highlights: ["Three.js 3D", "WebRTC P2P", "Zero install"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/Stickbrawl.git",
      "-> WebGL 3D combat loop + WebRTC peer signaling active",
    ],
    featured: false,
  },
  {
    slug: "sih-2026-explorer",
    title: "SIH 2026 Explorer",
    category: "Web",
    tag: "226-PS Offline Explorer",
    oneLiner:
      "Searchable offline-ready catalog for filtering all 226 Smart India Hackathon problem statements by theme and category.",
    dates: "2026",
    role: "Author",
    problem:
      "Browsing hundreds of hackathon problem statements in static portals slows down team shortlisting and domain filtering.",
    solution:
      "Created a fast client-side explorer with instant search, category filtering, and an integrated walkthrough intro.",
    result:
      "Public explorer deployed for fast team discovery across 226 Smart India Hackathon statements.",
    skillsShown: ["Client-Side Search", "Data Filtering", "Static Web"],
    stack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    githubUrl: "https://github.com/tyranthOM/SIH-2026-PS",
    liveUrl: "https://sih-2026-ps-one.vercel.app",
    videoUrl: "https://sih-2026-ps-one.vercel.app/promo.mp4",
    windowTitle: "sih // 2026",
    videoBadge: "226 PS · MP4",
    installCmd: "git clone https://github.com/tyranthOM/SIH-2026-PS.git",
    highlights: ["226 statements", "Offline search", "Theme filter"],
    cliLines: [
      "$ git clone https://github.com/tyranthOM/SIH-2026-PS.git",
      "-> Indexed all 226 Smart India Hackathon statements offline",
    ],
    featured: false,
  },
];

export const LEADERSHIP_EXPERIENCE: LeadershipExperience[] = [
  {
    period: "2025 to Present",
    role: "Web App Head",
    organization: "SAKEC Pratishtha'27",
    bullets: [
      "Lead the web application architecture, registration portals and scheduling systems for SAKEC's flagship college festival.",
      "Coordinate UI/UX, payment reconciliation and server scaling for peak traffic.",
    ],
  },
  {
    period: "Aug 2025 to Present",
    role: "Database Head",
    organization: "SAKEC Alumni Association",
    bullets: [
      "Own backend data systems, database management and information flow for the alumni network.",
      "Maintain data integrity, structured queries, and secure records for institutional alumni outreach.",
    ],
  },
  {
    period: "Jul 2025 to Sep 2025",
    role: "Full Stack Web Developer Intern",
    organization: "Partners Beverages and Solutions",
    bullets: [
      "Engineered Cafe La Roche campus canteen ordering platform with live Razorpay payments and WebSocket kitchen tokens.",
      "Delivered as a ₹17,500 commercial paid engagement reaching 500-700 students and saving ~20 minutes per order.",
    ],
  },
  {
    period: "Jan 2025 to Apr 2025",
    role: "Team Lead & Research Curator",
    organization: "Bridge IT (Biotech-KISAN Hub Proposal)",
    bullets: [
      "Led a six-person student research team and coordinated platform, research and field-outreach groups against proposal milestones for the DBT Biotech-KISAN submission.",
    ],
  },
];

export const SKILLS_GROUPS = [
  {
    category: "Product & Leadership",
    skills: [
      "Team Leadership (6-person team)",
      "Product Roadmapping",
      "Stakeholder Pitching",
      "Cross-Functional Coordination",
      "Technical Documentation",
    ],
  },
  {
    category: "AI & Data",
    skills: ["Python", "NumPy", "Pandas", "AI Negotiation Chatbots"],
  },
  {
    category: "Engineering",
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Razorpay",
      "WebSockets",
      "C++20",
      "Git / GitHub",
    ],
  },
];

export const COMMERCIAL_BUILDS: CommercialBuild[] = [
  {
    id: "comm-la-roche",
    title: "Cafe La Roche",
    client: "Partners Beverages & Solutions",
    engagementType: "Paid Client Build · ₹17,500",
    year: "2025",
    summary:
      "Campus canteen pre-ordering app where students order during lectures, pay via Razorpay, and collect on break with live WebSocket kitchen tokens.",
    impact: "Serves 500–700 students daily · Saves ~20 min wait per order",
    stack: ["React", "Node.js", "MongoDB", "Razorpay", "WebSockets"],
    liveUrl: "https://larochecafe.in",
    caseStudySlug: "cafe-la-roche",
    status: "LIVE",
    videoUrl: "https://la-roche-cafe-cms.vercel.app/promo.mp4",
    windowTitle: "laroche // cafe",
    videoBadge: "SOCKET.IO · MP4",
    cliLines: [
      "$ npm run dev",
      "-> Student storefront & @sakec.ac.in SSO active",
      "-> Live Socket.IO kitchen token queue connected",
    ],
  },
  {
    id: "comm-civil-quotation",
    title: "Civil Quotation Maker",
    client: "Civil Contracting & Site Billing",
    engagementType: "Billing & Quotation PWA",
    year: "2026",
    summary:
      "Installable quotation tool for civil contractors to itemize site works, calculate discounts in ₹, save drafts offline, export PDFs, and share directly on WhatsApp.",
    impact: "1-click PDF export, offline drafts & direct WhatsApp dispatch",
    stack: ["Installable PWA", "PDF Export", "WhatsApp Share"],
    liveUrl: "https://civil-contractor-quotation.vercel.app/",
    status: "LIVE",
    videoUrl: "/videos/civil-quotation-light.mp4",
    lightVideoUrl: "/videos/civil-quotation-light.mp4",
    darkVideoUrl: "/videos/civil-quotation-dark.mp4",
    windowTitle: "civil // quotation",
    videoBadge: "PWA · MP4",
    cliLines: [
      "$ npm run build",
      "-> Offline site-estimate ledger & INR calculator ready",
      "-> 1-click PDF export & WhatsApp dispatch",
    ],
  },
  {
    id: "comm-ujwala-roadways",
    title: "Ujwala Roadways Dispatch",
    client: "Ujwala Roadways Transport & Logistics",
    engagementType: "Operations Web App",
    year: "2026",
    summary:
      "Installable dispatch and loading entry system to track company-wise parties, bill numbers, bale counts, LR entries, and loading invoices offline-first.",
    impact: "Replaces paper dispatch logs with instant browser-saved invoices",
    stack: ["Next.js", "Installable PWA", "Loading Invoices"],
    liveUrl: "https://ujwala-roadways.vercel.app/",
    status: "LIVE",
    videoUrl: "/videos/ujwala-roadways-light.mp4",
    lightVideoUrl: "/videos/ujwala-roadways-light.mp4",
    darkVideoUrl: "/videos/ujwala-roadways-dark.mp4",
    windowTitle: "ujwala // roadways",
    videoBadge: "NEXT.JS · MP4",
    cliLines: [
      "$ npm run build",
      "-> Loading log, GST Invoice, Freight Dues & OCR active",
      "-> Local browser persistence with zero server setup",
    ],
  },
];
