export const profile = {
  name: "Mohamed Kaif Ansari",
  title: "Full-stack developer and open-source community contributor",
  location: "Bardoli, Gujarat, India",
  email: "kaifariz510@gmail.com",
  github: "https://github.com/kaifansariw",
  linkedin: "https://www.linkedin.com/in/mohamed-kaif-ansari-233389369/",
  resume: "/resume.pdf",
  updated: "August 2026",
  lead: [
    "Mohamed Kaif Ansari is a full-stack developer based in Bardoli, Gujarat, India. His work centers on building interactive web applications, AI-assisted products, and community-led open-source projects.",
    "He is currently pursuing a Bachelor of Technology in Computer Science and Engineering at Uka Tarsadia University, and has contributed to programs such as Winter of Code Social '25, Elite Coder's Winter of Code, Open Source Connect India '25, and Open-Odyssey 2.0.",
  ],
  quickFacts: [
    ["Status", "B.Tech student and builder"],
    ["Base", "Bardoli, Gujarat, India"],
    ["Education", "Uka Tarsadia University"],
    ["Focus", "React, Node.js, Django, AI apps"],
    ["Known for", "GameHub, ChatSpark, Toge.io"],
    ["Open source", "Project admin, community management"],
  ],
  education: [
    {
      institution: "Uka Tarsadia University (UTU)",
      place: "Bardoli, Gujarat, India",
      detail:
        "Bachelor of Technology in Computer Science and Engineering",
      timeline: "2024 - 2028 (Expected)",
      note: "CGPA: 9.06",
    },
    {
      institution: "S.B.R. Science Concept School",
      place: "Bardoli, Gujarat, India",
      detail: "Higher Secondary Certificate (12th)",
      timeline: "2023 - 2024",
      note: "73%",
    },
    {
      institution: "Shree K.B. Patel English Medium School",
      place: "Vyara, Gujarat, India",
      detail: "Secondary School Certificate (10th)",
      timeline: "2021 - 2022",
      note: "77%",
    },
  ],
  experience: [
    {
      organization: "Winter of Code Social '25",
      role: "Project Admin",
      timeline: "November 2025 - February 2026",
      mode: "Remote",
      certificate: true,
      points: [
        "Oversaw contributor onboarding, workflow management, issue tracking, and documentation.",
        "Guided contributors through open-source best practices, reviewed pull requests, and maintained code quality.",
        "Delivered 30+ impactful contributions to GameHub while demonstrating leadership and collaboration.",
      ],
    },
    {
      organization: "Elite Coder's Winter of Code '25 & '26",
      role: "Community Manager",
      timeline: "November 2025 - Present",
      mode: "Remote",
      certificate: true,
      points: [
        "Led community management, resolved doubts, and removed rule violators to protect leaderboard integrity.",
        "Moderated Discord, enforced event rules, and maintained healthy contributor conversations.",
        "Improved contributor engagement by clarifying workflows and speeding up communication.",
      ],
    },
  ],
  projects: [
    {
      name: "GameHub",
      stack: "HTML5, CSS3, JavaScript, Tailwind CSS, React 19, Vite",
      github: "https://github.com/kaifansariw/GameHub",
      live: "https://game-hub-jade-three.vercel.app/",
      points: [
        "Built a responsive gaming platform with 5+ browser games featuring collision detection and score tracking.",
        "Designed a modern UI with theme switching, animated components, real-time search, and localStorage preferences.",
        "Expanded the platform into a full-stack experience using React 19, Vite, Framer Motion, Zustand, and glassmorphism-inspired visuals.",
        "Engineered a Django REST backend with JWT and Google OAuth 2.0 plus leaderboard APIs, deployed on Vercel and Render.",
      ],
    },
    {
      name: "ChatSpark",
      stack:
        "React, JavaScript, Node.js, Express, MongoDB, Google Gemini, JWT, AWS, GitHub Actions",
      github: "https://github.com/kaifansariw/chatSpark",
      live: "http://ec2-16-171-133-200.eu-north-1.compute.amazonaws.com",
      points: [
        "Built a full-stack AI chatbot with React and Gemini, supporting chat threads and AI-generated responses.",
        "Implemented JWT authentication, protected APIs, and secure session handling.",
        "Integrated the Google Gemini API for real-time AI-powered conversational responses.",
        "Deployed the application on AWS EC2 with Nginx, PM2, and GitHub Actions CI/CD.",
      ],
    },
    {
      name: "Toge.io",
      stack: "React.js, Vite, Node.js, Socket.IO, HTML5 Canvas",
      github: "https://github.com/kaifansariw/Toge.io",
      live: "https://togeio-frontend.onrender.com/",
      points: [
        "Built a real-time collaborative sketchboard with room-based sync and cursor sharing.",
        "Implemented canvas tooling with freehand strokes, shapes, arrows, pan and zoom, grid overlays, and undo/redo history.",
        "Architected a modular React codebase with a collaboration session abstraction for future extensibility.",
      ],
    },
  ],
  skills: [
    {
      label: "Languages",
      values: ["JavaScript", "HTML", "CSS", "Dart"],
    },
    {
      label: "Frameworks and libraries",
      values: [
        "React.js",
        "Express.js",
        "Node.js",
        "Tailwind CSS",
        "Bootstrap",
        "Redux Toolkit",
        "Flutter",
        "EJS",
      ],
    },
    {
      label: "Developer tools and hosting",
      values: [
        "Git",
        "GitHub Actions",
        "CI/CD",
        "Docker",
        "Vercel",
        "Render",
        "AWS EC2",
      ],
    },
    {
      label: "Databases",
      values: ["SQL", "MongoDB", "PostgreSQL", "Supabase"],
    },
  ],
  responsibilities: [
    {
      title: "Open Source Connect India '25",
      detail:
        "Managed a repository using assigned OSCI labels, guided contributors, ranked 1st among 50 projects, and gained 300+ points.",
    },
    {
      title: "Confluence 1.0",
      detail:
        "Mentored first-year students of SRM Institute during the Confluence 1.0 Hackathon.",
    },
  ],
  achievements: [
    "Open-Odyssey 2.0 '25: Ranked 26 with high-impact pull requests including a dark mode toggle, controller refactoring, and bug fixes.",
    "Indian Talent Olympiad | NKO (2019-2020): First Class in Round 1 and State Rank 318 in Round 2.",
    "NOF | AI Olympiad (2018-2019): International Rank 4192, State Rank 1576, and Class Rank 17.",
    "Computer Intelligence Olympiad (2017-2018): Recognized as 2nd Runner-Up at the school level.",
  ],
  externalLinks: [
    ["GitHub", "https://github.com/kaifansariw"],
    ["LinkedIn", "https://www.linkedin.com/in/mohamed-kaif-ansari-233389369/"],
    ["Resume PDF", "/resume.pdf"],
  ],
};

export const sectionOrder = [
  { id: "overview", label: "Overview" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Technical skills" },
  { id: "responsibility", label: "Responsibility" },
  { id: "achievements", label: "Achievements" },
  { id: "links", label: "External links" },
];
