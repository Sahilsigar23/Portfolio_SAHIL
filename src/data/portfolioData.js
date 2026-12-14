export const heroData = {
  availability: "Available for Full-Time Opportunities",
  greeting: "Hi, I'm Sahil Sigar",
  name: "Sahil Sigar",
  tagline: "Software Engineer | Full Stack Developer | AI Engineer",
  typewriterStrings: [
    "Software Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "Backend Systems Engineer",
  ],
  summary: [
    "I build scalable web applications, reliable backend systems, and AI-powered solutions that solve real-world problems.",
    "Passionate about building products from idea to deployment, working with modern technologies, and solving challenging engineering problems.",
  ],
  focusAreas: [
    "Full Stack Development",
    "Backend Engineering",
    "Generative AI",
    "System Design",
  ],
  location: "Gurugram, India · Open to opportunities",
};

export const aboutData = {
  paragraphs: [
    "I'm a Computer Science graduate from the Indian Institute of Information Technology (IIIT), Nagpur, with hands-on experience in software engineering, full-stack development, backend systems, and AI-powered applications.",
    "Currently, I work as a Software Development Engineer at ZiffyHealth, where I contribute to building a multi-tenant healthcare platform involving patient management, doctor workflows, telemedicine, and AI-powered features.",
    "I enjoy developing scalable REST APIs, designing database architectures, integrating third-party services, and building intelligent applications using modern AI technologies.",
    "I have contributed to production-level applications, worked across multiple repositories, and collaborated on features from development to deployment.",
    "Outside of development, I enjoy solving Data Structures and Algorithms problems and continuously exploring new technologies.",
  ],
};

export const experienceData = [
  {
    role: "Software Development Engineer",
    company: "ZiffyHealth",
    period: "April 2026 – Present",
    location: "Remote",
    highlights: [
      "Contributing to a multi-tenant healthcare platform covering patient, clinic, doctor, and telemedicine workflows.",
      "Developed and maintained 30+ REST API endpoints using FastAPI and PostgreSQL.",
      "Contributed 125+ merged pull requests across 4 repositories.",
      "Implemented secure family account management supporting up to 6 profiles per verified phone number.",
      "Worked on PostgreSQL Row-Level Security (RLS), JWT authentication, and refresh-token management.",
      "Built ECG and vitals data workflows with Google Cloud Storage integration, reducing storage overhead by approximately 30%.",
      "Integrated AI-powered speech-to-text functionality using Gemini on Vertex AI to generate SOAP notes and prescriptions.",
    ],
  },
  {
    role: "Software Engineer Intern (AI & Full Stack)",
    company: "Asynq AI",
    period: "August 2025 – March 2026",
    location: "Gurgaon",
    highlights: [
      "Worked on a property-management and communication platform supporting multiple clients.",
      "Developed backend APIs and database integrations for application workflows.",
      "Integrated WhatsApp automation using Evolution API and Chatwoot.",
      "Built AI-powered email automation and escalation workflows using n8n.",
      "Worked on message synchronization, deduplication, campaign recovery, and automation reliability.",
      "Contributed to improvements that increased message-processing efficiency by approximately 20%.",
    ],
  },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    colSpan: { md: 6, lg: 4 },
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend Development",
    colSpan: { md: 6, lg: 4 },
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "Redux Toolkit",
      "TanStack Query",
      "HTML5 / CSS3",
    ],
  },
  {
    category: "Backend Development",
    colSpan: { md: 6, lg: 4 },
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
      "Apache Kafka",
      "JWT Authentication",
    ],
  },
  {
    category: "Databases & Cloud",
    colSpan: { md: 6, lg: 4 },
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "Firebase",
      "Google Cloud Platform (GCP)",
    ],
  },
  {
    category: "AI & Generative AI",
    colSpan: { md: 6, lg: 4 },
    items: [
      "Google Gemini",
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "RAG",
      "AI Agents",
    ],
  },
  {
    category: "Tools, DevOps & Testing",
    colSpan: { md: 6, lg: 4 },
    items: [
      "Git & GitHub",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "n8n",
      "Pytest",
      "Vitest",
      "Postman",
      "Vercel",
    ],
  },
];

export const projectsData = [
  {
    id: "github-automation-bot",
    title: "GitHub Automation Bot",
    description:
      "An AI-powered GitHub automation platform that processes repository events and automates issue management using Gemini and GitHub APIs.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Gemini",
      "Slack",
    ],
    highlights: [
      "HMAC verification",
      "AES-256-GCM encryption",
      "Async processing",
    ],
    demoLink: "https://github-automation-bot-psi.vercel.app/",
    ghLink: "https://github.com/Sahilsigar23/github-automation-bot",
    imageKey: "githubBot",
  },
  {
    id: "watchlens",
    title: "WatchLens",
    description:
      "A YouTube watch-time tracking application that distinguishes between watched and skipped video time using a player-event state machine.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Vitest"],
    highlights: [
      "Event-driven tracking",
      "Data integrity",
      "Secure authentication",
    ],
    demoLink: "https://watch-lens-murex.vercel.app/",
    ghLink: "https://github.com/Sahilsigar23/WatchLens",
    imageKey: "watchLens",
  },
  {
    id: "tripmanager",
    title: "TripManager — AI Trip Planner",
    description:
      "An AI-powered travel planning application that generates personalized itineraries with interactive maps and location-based recommendations.",
    techStack: ["React", "Tailwind CSS", "Firebase", "Gemini", "Leaflet"],
    highlights: [
      "AI-generated itineraries",
      "Maps",
      "Firebase Authentication",
    ],
    demoLink: "https://travel-planner-xi-one.vercel.app/",
    ghLink: "https://github.com/Sahilsigar23/Travel-planner",
    imageKey: "tripManager",
  },
  {
    id: "realtime-chat",
    title: "Real-Time Chat Application",
    description:
      "A real-time messaging platform with authentication, instant communication, and media sharing capabilities.",
    techStack: ["MongoDB", "Express", "React", "Node.js", "Socket.IO"],
    highlights: [],
    demoLink: "https://real-time-chat-app-1-gi6s.onrender.com/",
    ghLink: "https://github.com/Sahilsigar23/Real-time-chat-app",
    imageKey: "chatApp",
  },
];

export const achievementsData = [
  {
    metric: "800+",
    title: "DSA Problems Solved",
    subtitle: "Across coding platforms",
  },
  {
    metric: "1612",
    title: "LeetCode Rating",
    subtitle: "Top 10% achievement",
  },
  {
    metric: "3-Star",
    title: "CodeChef",
    subtitle: "Competitive programming",
  },
  {
    metric: "Top 5",
    title: "IIIT Nagpur Hackathon",
    subtitle: "Among 100+ projects",
  },
];

export const educationData = {
  institution: "Indian Institute of Information Technology (IIIT), Nagpur",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Engineering",
  graduation: "2026",
  cgpa: "7.61",
};

export const contactData = {
  heading: "Let's Build Something Great Together!",
  description: [
    "I'm always interested in discussing exciting software engineering opportunities, innovative projects, and collaborations.",
    "Whether you're hiring, building a product, or simply want to connect, feel free to reach out.",
  ],
  email: "sahilsigar321@gmail.com",
  linkedin: "https://www.linkedin.com/in/sahil-sigar-0198a4297",
  github: "https://github.com/Sahilsigar23",
  location: "Gurugram, India",
  closingLine:
    "Turning ideas into scalable software, one line of code at a time.",
};
