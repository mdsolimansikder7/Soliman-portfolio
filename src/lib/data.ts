export type ProfileData = {
  name: string;
  brandFirst: string;
  brandSuffix: string;
  brandMark: string;
  role: string;
  location: string;
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  resumePath: string;
  photo: string;
  footerTagline: string;
  footerLocation: string;
};

export const profile: ProfileData = {
  name: "Md. Soliman Sikder",
  brandFirst: "soliman",
  brandSuffix: "dev",
  brandMark: "S.",
  role: "Full Stack Developer",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/mdsolimansikder7",
  linkedin: "https://www.linkedin.com/in/mdsolimansikder7",
  email: "mdsolimansikder62@gmail.com",
  phone: "+8801791445773",
  resumePath: "/resume/Md_Soliman_Sikder_Resume.pdf",
  photo: "/images/profile.png",
  footerTagline: "Designed with curiosity. Built with care.",
  footerLocation: "MADE IN BANGLADESH",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export type HeroData = {
  badgeRole: string;
  badgeStatus: string;
  headlineTop: string;
  headlineAccent: string;
  introPrefix: string;
  description: string;
  primaryCtaText: string;
  resumeButtonText: string;
  availabilityText: string;
  portraitCaptionLeft: string;
  portraitCaptionRight: string;
  floatingCard1Title: string;
  floatingCard1Sub: string;
  floatingCard2Title: string;
  floatingCard2Sub: string;
  coordTop: string;
  coordBottom: string;
  focusItems: string[];
};

export const defaultHero: HeroData = {
  badgeRole: "FULL STACK DEVELOPER",
  badgeStatus: "OPEN TO OPPORTUNITIES",
  headlineTop: "I craft digital",
  headlineAccent: "experiences",
  introPrefix: "Hey, I'm",
  description:
    "a full stack developer who turns ideas into clear, thoughtful, and engaging web experiences.",
  primaryCtaText: "Explore my work",
  resumeButtonText: "Resume",
  availabilityText: "● AVAILABLE",
  portraitCaptionLeft: "BUILDING WITH PURPOSE",
  portraitCaptionRight: "BD · 2026",
  floatingCard1Title: "Clean code",
  floatingCard1Sub: "Thoughtful by design",
  floatingCard2Title: "Modern stack",
  floatingCard2Sub: "React · Next · TypeScript",
  coordTop: "DHAKA / BANGLADESH",
  coordBottom: "FIG. 01 — THE BUILDER",
  focusItems: [
    "Responsive interfaces",
    "Useful digital products",
    "Full-stack growth",
    "Continuous learning",
  ],
};

export type AboutPrinciple = {
  icon: "mouse" | "layers" | "code" | "sparkles" | "globe";
  title: string;
  text: string;
};

export type AboutData = {
  overline: string;
  headingLine1: string;
  headingAccent: string;
  paragraphs: string[];
  githubLinkText: string;
  principles: AboutPrinciple[];
};

export const defaultAbout: AboutData = {
  overline: "A LITTLE ABOUT THE PERSON BEHIND THE PIXELS",
  headingLine1: "Curiosity first.",
  headingAccent: "Code follows.",
  paragraphs: [
    "I enjoy the moment when a rough idea becomes something people can actually use. My journey started with the fundamentals of the web and grew into building interfaces with React and Next.js.",
    "I care about the details: a layout that feels natural on a phone, content that is easy to scan, and interactions that make a product feel alive. I'm also exploring backend development so I can understand and build more of the complete experience.",
    "Beyond code, I like exploring new tools, learning by building, and turning small experiments into practical projects. I believe good work comes from staying curious and improving every day.",
  ],
  githubLinkText: "A closer look at my code",
  principles: [
    {
      icon: "mouse",
      title: "User-first thinking",
      text: "Interfaces should be intuitive, accessible, and genuinely helpful.",
    },
    {
      icon: "layers",
      title: "Details matter",
      text: "Good spacing, clear hierarchy, and small interactions make the difference.",
    },
    {
      icon: "code",
      title: "Learn by shipping",
      text: "Real projects turn concepts into skills and lessons into progress.",
    },
  ],
};

export type SkillGroup = {
  id?: string;
  title: string;
  description: string;
  icon?: "code" | "layers" | "globe";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that feel intuitive and polished.",
    icon: "code",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    description: "Learning how the complete product works.",
    icon: "layers",
    skills: [
      "Node.js",
      "REST APIs",
      "Express.js",
      "Mongoose",
      "SQL",
      "MongoDB",
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Building, shipping, and improving reliably.",
    icon: "globe",
    skills: ["Git", "GitHub", "Vercel", "Figma", "VS Code", "Linux"],
  },
];

export type SkillsSectionData = {
  overline: string;
  headingPrefix: string;
  headingAccent: string;
  aside: string;
  groups: SkillGroup[];
};

export const defaultSkillsSection: SkillsSectionData = {
  overline: "TOOLS I REACH FOR",
  headingPrefix: "A growing",
  headingAccent: "toolkit.",
  aside:
    "A practical stack for building modern interfaces today — and understanding more of the system behind them tomorrow.",
  groups: skillGroups,
};

export type JourneyStep = {
  id: string;
  category: string;
  date: string;
  title: string;
  text: string;
  icon: "calendar" | "book" | "graduation" | "sparkles";
  active?: boolean;
};

export type JourneyData = {
  overline: string;
  headingPrefix: string;
  headingAccent: string;
  aside: string;
  steps: JourneyStep[];
  noteLabel: string;
  noteTitle: string;
  noteText: string;
  notePillars: string[];
};

export const defaultJourney: JourneyData = {
  overline: "MY ACADEMIC BACKGROUND",
  headingPrefix: "Learning today,",
  headingAccent: "building tomorrow.",
  aside:
    "My journey from secondary education to computer science is driven by curiosity, continuous learning, and a passion for building useful digital products.",
  steps: [
    {
      id: "bsc-cse",
      category: "UNDERGRADUATE EDUCATION",
      date: "2025 – PRESENT · 5TH SEMESTER",
      title: "B.Sc. in Computer Science and Engineering",
      text: "Currently pursuing my undergraduate degree in Computer Science and Engineering at Sonargaon University. I am in my 5th semester, strengthening my programming, software development, and problem-solving skills.",
      icon: "calendar",
      active: true,
    },
    {
      id: "hsc",
      category: "HIGHER SECONDARY EDUCATION",
      date: "COMPLETED · 2023",
      title: "Higher Secondary Certificate (HSC)",
      text: "Completed my HSC in 2023 at Government Maulana Mohammad Ali College, building a strong academic foundation for my university studies.",
      icon: "book",
      active: false,
    },
    {
      id: "ssc",
      category: "SECONDARY EDUCATION",
      date: "COMPLETED · 2021",
      title: "Secondary School Certificate (SSC)",
      text: "Completed my SSC in 2021 at Bindubasini Government Boys' High School, taking my first major step in my academic journey.",
      icon: "graduation",
      active: false,
    },
  ],
  noteLabel: "CURRENT FOCUS",
  noteTitle: "Growing as a computer science student and developer.",
  noteText:
    "Exploring modern web technologies, developing real-world projects, and strengthening my skills in full-stack development.",
  notePillars: ["LEARN", "BUILD", "GROW"],
};

export type ContactSectionData = {
  bandOverline: string;
  bandHeadingLine1: string;
  bandHeadingAccent: string;
  bandButtonText: string;
  overline: string;
  headingLine1: string;
  headingPrefix2: string;
  headingAccent: string;
  description: string;
};

export const defaultContactSection: ContactSectionData = {
  bandOverline: "HAVE A PROJECT IN MIND?",
  bandHeadingLine1: "Let's make something",
  bandHeadingAccent: "meaningful.",
  bandButtonText: "Start a conversation",
  overline: "OPEN TO GOOD CONVERSATIONS",
  headingLine1: "Have a good one",
  headingPrefix2: "in",
  headingAccent: "mind?",
  description:
    "Whether it's a collaboration, an opportunity, or just a conversation about the web — my inbox is open.",
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl?: string;
  marketplaceUrl?: string;
  repoUrl: string;
  challenges: string[];
  improvements: string[];
  implementedFeatures?: string[];
  featured: string;
  hidden?: boolean;
  order?: number;
};

export const projects: Project[] = [
  {
    slug: "zayro-cloth",
    name: "Zayro",
    category: "E-commerce",
    featured: "Full-Stack Web App",

    summary:
      "A modern, mobile-first online clothing store with powerful filters, sorting, wishlist, cart and dark mode, built with Next.js, Express.js and MongoDB.",

    description:
      "Zayro is a full-stack e-commerce platform for fashion shopping. Customers can browse products by category, filter by price, color, size and style, sort by popularity, newest or price, and view detailed product pages with image galleries, ratings and reviews. The app includes a wishlist, shopping cart, product search and light and dark themes. The frontend is built with Next.js and Tailwind CSS, while a Node.js and Express.js REST API with MongoDB powers products, categories and store data, and Cloudflare R2 stores product images. It is designed mobile-first, with a slide-in filters drawer, clean one-line breadcrumbs, equal-height product cards and branded 404 and error pages for a smooth experience on every screen size.",

    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Cloudflare R2",
      "REST API",
      "Vercel",
    ],

    image: "/images/zayro-cloth.webp",

    liveUrl: "https://zayro-cloth.vercel.app",

    repoUrl: "https://github.com/mdsolimansikder7/zayro-cloth-client",

    challenges: [
      "Designing a mobile-friendly filters drawer for category, price, color, size and style.",
      "Keeping product cards, prices and discount badges aligned across different screen sizes.",
      "Building a reusable breadcrumb that stays on one line, even with long product names.",
      "Building a REST API with Express.js and MongoDB for products, filters and sorting.",
      "Connecting the frontend to the API through a proxy to avoid cross-domain cookie issues.",
      "Deploying the Express.js API and Next.js frontend as separate Vercel projects.",
      "Supporting light and dark mode consistently across every page.",
    ],

    improvements: [
      "Add secure online payment and checkout integration.",
      "Add order tracking and order history for customers.",
      "Improve search with suggestions and typo tolerance.",
      "Add API caching and rate limiting for better performance and security.",
      "Add product recommendations and recently viewed items.",
      "Add multi-language and multi-currency support.",
    ],
  },

  {
  slug: "hireloop",
  name: "HireLoop",
  category: "Job Portal",
  featured: "Full-Stack Web App",

  summary:
    "A modern, full-stack job portal connecting job seekers with recruiters through advanced job discovery, application tracking, recruiter dashboards and career management tools.",

  description:
    "HireLoop is a full-stack recruitment platform designed to simplify the hiring process for both job seekers and recruiters. Job seekers can explore job opportunities, search and filter listings, save favorite jobs, apply for positions, manage applications and track their application status. The platform also includes profile management, resume-building features, career resources and salary insights. Recruiters can create and manage job listings, review candidate applications, monitor recruitment analytics and update application statuses through a dedicated dashboard. The platform features role-based access for job seekers, recruiters and administrators, secure authentication through email/password, Google and LinkedIn login, and Stripe-powered subscription and billing functionality. Built with Next.js, TypeScript and MongoDB, HireLoop delivers a responsive and streamlined recruitment experience.",

  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "shadcn/ui",
    "Base UI",
    "Lucide React",
    "Node.js",
    "MongoDB",
    "Better Auth",
    "Stripe",
    "Zod",
    "REST API",
    "Vercel",
  ],

  image: "/images/hireloop.webp",

  liveUrl: "https://hireloop-chi-seven.vercel.app",

  repoUrl: "https://github.com/mdsolimansikder7/hireloop",

  implementedFeatures: [
    "Role-based authentication and access control for job seekers, recruiters and administrators.",
    "Google and LinkedIn social login alongside email and password authentication.",
    "Dedicated dashboards and navigation systems for different user roles.",
    "Job creation, editing and management with detailed job specifications and salary information.",
    "Complete job application workflow with multiple recruitment statuses.",
    "Recruiter dashboard for managing applicants, candidate information and recruitment statistics.",
    "Advanced job search with multiple filters and intelligent search suggestions.",
    "Comprehensive recruitment analytics and reporting dashboards.",
    "Stripe-powered payment options and subscription management.",
    "Secure session management and protected routes using Better Auth and Next.js proxy.",
    "MongoDB data management across users, jobs, applications, interviews and offers.",
    "Responsive user interfaces across different dashboard layouts.",
  ],

  challenges: [
    "Implementing role-based authentication and access control across multiple user types.",
    "Integrating Google and LinkedIn social authentication with email and password login.",
    "Building separate dashboard experiences and navigation systems for different roles.",
    "Developing a flexible job posting and management system.",
    "Managing complex job application workflows and recruitment statuses.",
    "Creating advanced job search, filtering and intelligent search suggestions.",
    "Building comprehensive recruitment analytics and reporting functionality.",
    "Integrating Stripe payments and managing subscription states.",
    "Implementing secure session handling and protected routes.",
    "Managing interconnected MongoDB collections for users, jobs, applications, interviews and offers.",
    "Maintaining responsive and consistent UI across the entire platform.",
  ],

  improvements: [
    "Implement AI-powered job recommendations based on candidate skills and experience.",
    "Add advanced resume parsing and automatic candidate-job matching.",
    "Integrate email and push notifications for application status updates.",
    "Add real-time messaging between recruiters and job seekers.",
    "Integrate video interview platforms and automated scheduling.",
    "Expand multi-language support for a wider audience.",
  ],
},


    {
    slug: "humanova",
    name: "Humanova",
    category: "Community Platform",
    featured: "Community Event Platform",

    summary:
      "A community event platform that helps people discover, create and join local social-service activities, connecting volunteers and organizers.",

    description:
      "Humanova is a community-focused event platform for discovering, creating and participating in local social-service activities. Visitors can browse upcoming events, search by keyword and filter by category, while authenticated users can create, update and delete their own events, join events, and track the events they created or joined from a personal dashboard. The app supports email/password and Google sign-in through Better Auth, JWT-protected API requests, a user profile page, light and dark themes, toast notifications and confirmation dialogs. Built with Next.js 16, React 19 and Tailwind CSS 4, it is fully responsive across desktop and mobile.",

    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Base UI",
      "Better Auth",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "Vercel",
    ],

    image: "/images/humanova.webp",

    liveUrl: "https://humanova7.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/Humanova",

    challenges: [
      "Building event creation, update and delete flows with ownership checks.",
      "Implementing email/password and Google authentication with Better Auth.",
      "Protecting API requests with JWT bearer tokens.",
      "Tracking joined events and showing the correct joining status for each user.",
      "Building search and category filters for browsing events.",
      "Keeping the interface responsive and consistent across light and dark themes.",
    ],

    improvements: [
      "Add event reminders and email notifications.",
      "Add maps and location-based event discovery.",
      "Introduce volunteer profiles, badges and activity history.",
      "Add comments and event photo galleries.",
      "Improve accessibility and add automated tests.",
      "Add an admin panel for moderating events and users.",
    ],
  },

  {
    slug: "git-folder-manager",
    name: "Git Folder Manager",
    category: "Developer Tool",
    featured: "VS Code Extension",

    summary:
      "A VS Code extension that simplifies GitHub folder and individual file push workflows with flexible commit and permission controls.",

    description:
      "Git Folder Manager is a Visual Studio Code extension designed to make GitHub workflows more flexible and convenient. It allows developers to select and push entire folders or individual files to GitHub directly from VS Code. The extension provides a commit message dialog before pushing changes, permission confirmation for GitHub operations, and a Don't Ask Again option to remember user preferences. Its goal is to simplify file management and give developers more control over their GitHub push workflow.",

    stack: [
      "TypeScript",
      "Node.js",
      "VS Code Extension API",
      "Git",
      "GitHub API",
      "GitHub REST API",
    ],

    image: "/images/git-folder-manager.webp",

    marketplaceUrl:
      "https://marketplace.visualstudio.com/items?itemName=mdsolimansikder07.git-folder-manage",

    repoUrl: "https://github.com/mdsolimansikder7/Git-Folder-Manager",

    challenges: [
      "Implementing folder-based GitHub push functionality inside VS Code.",
      "Supporting individual file selection and push operations.",
      "Designing a flexible workflow for managing Git commits.",
      "Implementing permission confirmation before pushing changes.",
      "Managing user preferences through a Don't Ask Again option.",
      "Providing a simple and intuitive extension interface.",
    ],

    improvements: [
      "Add support for multiple GitHub repositories.",
      "Improve folder and file selection workflows.",
      "Add branch selection before pushing changes.",
      "Introduce push history and commit tracking.",
      "Improve error handling and network failure recovery.",
      "Add more advanced Git operations and customization options.",
    ],
  },

  {
    slug: "nextjs-project-creator",
    name: "Next.js One-Click Project Creator",
    category: "Developer Tool",
    featured: "VS Code Extension",

    summary:
      "A VS Code extension that simplifies Next.js project creation with customizable configuration options and one-click project setup.",

    description:
      "Next.js One-Click Project Creator is a Visual Studio Code extension designed to make Next.js project setup faster and more convenient. It allows developers to create new Next.js applications directly from VS Code using an intuitive sidebar form or status bar command. The extension provides flexible configuration options, including TypeScript or JavaScript, ESLint, Biome, Tailwind CSS, React Compiler, App Router, Turbopack, and package manager selection. It also supports custom import aliases, project directory selection, saved default configurations, and automatic project opening. By integrating create-next-app into VS Code, the extension eliminates repetitive setup prompts and streamlines the development workflow.",

    stack: [
      "TypeScript",
      "Node.js",
      "VS Code Extension API",
      "Next.js",
      "React",
      "create-next-app",
      "npm",
    ],

    image: "/images/nextjs-project-creator.webp",

    liveUrl:
      "https://marketplace.visualstudio.com/items?itemName=mdsolimansikder07.nextjs-project-creator",

    repoUrl: "https://github.com/mdsolimansikder7/Next-Js-project-Creator",

    challenges: [
      "Integrating create-next-app with the VS Code extension workflow.",
      "Designing a user-friendly interface for Next.js project configuration.",
      "Supporting multiple programming languages and package managers.",
      "Managing various Next.js setup options and command-line flags.",
      "Implementing project directory selection and automatic project opening.",
      "Providing real-time command output and error feedback.",
      "Saving user preferences for faster project creation.",
    ],

    improvements: [
      "Add support for custom Next.js project templates.",
      "Introduce pre-configured project starter presets.",
      "Add support for popular UI libraries and integrations.",
      "Improve project creation progress tracking.",
      "Add advanced configuration options for Next.js projects.",
      "Enhance error handling and project setup recovery.",
      "Introduce reusable configuration profiles.",
    ],
  },

  {
    slug: "su-calendar-sync",
    name: "SU Calendar Sync",
    category: "Productivity Tool",
    featured: "Useful Automation",

    summary:
      "A calendar-focused tool that helps students organize academic schedules and keep track of important class dates.",

    description:
      "SU Calendar Sync is designed to make academic schedules easier to manage. Students can work with class routine information and use calendar integrations to keep important dates accessible across their devices.",

    stack: ["JavaScript", "React", "Web APIs", "CSS"],

    image: "/images/screenshot-home.webp",

    liveUrl: "https://sucalendersync.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/SU-Calender-Sync",

    challenges: [
      "Representing academic dates and class events consistently.",
      "Making routine information easy to understand for students.",
      "Working with calendar feeds and external calendar integrations.",
    ],

    improvements: [
      "Improve routine import and export options.",
      "Enhance mobile calendar browsing.",
      "Add notifications and timezone-aware scheduling.",
    ],
  },

  {
    slug: "boss-lab-console",
    name: "Boss Lab — Multi-language Code Console",
    category: "Developer Tool",
    featured: "Interactive Coding & Learning",

    summary:
      "A browser-based multi-language code playground for writing, running, and experimenting with JavaScript, Python, C, and C++.",

    description:
      "Boss Lab is an interactive coding environment built to make programming practice easier and more accessible. It features a Monaco-powered code editor, a smart console for displaying output and errors, multi-language execution, reusable code snippets, customizable editor settings, theme options, and shareable code links. The application is designed with a responsive interface for both desktop and mobile users.",

    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Monaco Editor",
      "Lucide React",
      "Motion",
      "Vercel",
    ],

    image: "/images/boss-console.webp",

    liveUrl: "https://boss-lab-console.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/Boss-Lab-Console",

    challenges: [
      "Building a responsive coding workspace with an editor and console.",
      "Supporting multiple programming languages through a unified interface.",
      "Integrating remote compilation for Python, C, and C++ while keeping JavaScript execution in the browser.",
      "Displaying program output, compiler errors, execution status, and timing clearly.",
      "Managing editor preferences, saved code, themes, and reusable snippets.",
      "Making the coding experience accessible across desktop and mobile layouts.",
    ],

    improvements: [
      "Add more beginner-friendly coding examples and guided exercises.",
      "Expand the snippets library with algorithms and data structure examples.",
      "Improve compiler error explanations and debugging assistance.",
      "Add code formatting and more editor customization options.",
      "Introduce coding challenges with test cases and expected outputs.",
      "Explore additional programming language support.",
    ],
  },

  {
    slug: "news-orbit",
    name: "News Orbit",
    category: "News Platform",
    featured: "Editorial Experience",

    summary:
      "A Bengali-first news experience with clear sections and readable typography.",

    description:
      "News Orbit is a news website focused on a clean reading experience, organized news sections, and a Bengali-friendly visual system. It aims to make browsing news straightforward across devices.",

    stack: ["Next.js", "React", "TypeScript", "CSS", "REST API"],

    image: "/images/news-orbit.webp",

    liveUrl: "https://newsorbit-nu.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7",

    challenges: [
      "Organizing multiple news sections into a consistent layout.",
      "Keeping Bengali typography readable across mobile and desktop.",
      "Handling remote API data and loading states.",
    ],

    improvements: [
      "Add search, bookmarks, and personalized topics.",
      "Improve accessibility and automated tests.",
      "Add richer article metadata and sharing actions.",
    ],
  },

  {
    slug: "medical-management",
    name: "Medical Management",
    category: "Healthcare Management System",
    featured: "Hospital Management Dashboard",

    summary:
      "A modern healthcare management dashboard for organizing patients, doctors, appointments, and hospital operations.",

    description:
      "Medical Management (MediCare) is a responsive hospital management dashboard designed to simplify healthcare administration. It provides dedicated interfaces for managing appointments, patients, doctors, consultations, laboratory workflows, pharmacy inventory, medical records, billing, reports, and staff. The application includes authentication interfaces, interactive charts, and light and dark themes.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Lucide React",
    ],

    image: "/images/medical-mang.webp",

    liveUrl: "https://medical-managment-seven.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/Medical-managment",

    challenges: [
      "Organizing multiple hospital management modules into a consistent dashboard.",
      "Building reusable and responsive UI components for healthcare workflows.",
      "Presenting dashboard statistics through interactive charts.",
      "Designing clear navigation for different management modules.",
    ],

    improvements: [
      "Integrate a secure backend and database for persistent medical records.",
      "Implement production-ready authentication and role-based authorization.",
      "Add real-time appointment scheduling and notifications.",
      "Strengthen patient data security and access controls.",
      "Add automated tests and improve accessibility.",
    ],
  },

  {
    slug: "krishi-bondu",
    name: "Krishi-Bondu",
    category: "Agriculture Technology Platform",
    featured: "Full-Stack Digital Agriculture Assistant",

    summary:
      "A Bengali-first digital agriculture platform that helps farmers access weather updates, crop market prices, farming guides, AI-assisted disease analysis, and essential agricultural tools.",

    description:
      "Krishi-Bondu is a full-stack digital agriculture platform designed to make farming information and tools more accessible to farmers in Bangladesh. Built with React, TypeScript, Vite, Node.js, Express, and MongoDB, the application brings together weather forecasts, crop market prices, cultivation guides, AI-assisted disease analysis, an agricultural calendar, farm expense tracking, a marketplace, and a farming Q&A system. It integrates Better Auth for authentication, Open-Meteo for weather data, and the Google Gemini API for optional AI-powered features. Its modular architecture separates frontend components, backend APIs, shared business logic, and authentication to support maintainability and deployment.",

    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Google Gemini API",
      "Open-Meteo API",
      "Vercel",
    ],

    image: "/images/krishi-bondu.webp",

    liveUrl: "https://krishi-bondu.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/Krishi-Bondu",

    challenges: [
      "Integrating weather information, agricultural data, and AI-assisted features into a unified platform.",
      "Designing a modular monorepo structure for the frontend, backend, and shared business logic.",
      "Implementing authentication and coordinating secure communication between the frontend and backend APIs.",
      "Building farmer-focused tools for market prices, crop guidance, farm management, and agricultural calculations.",
      "Configuring Vercel deployment, API routing, environment variables, and database connectivity.",
    ],

    improvements: [
      "Integrate verified agricultural market data sources for more reliable and up-to-date crop prices.",
      "Improve AI-assisted crop disease analysis with reliable agricultural datasets and expert-reviewed guidance.",
      "Add advanced farm analytics, expense reports, and crop profitability calculations.",
      "Expand the agricultural marketplace with secure transactions and improved seller management.",
      "Strengthen automated testing, accessibility, API security, and application performance monitoring.",
    ],
  },

  {
    slug: "chatly",
    name: "Chatly",
    category: "Real-Time Messaging Platform",
    featured: "Full-Stack Chat Application",

    summary:
      "A modern messaging platform for real-time conversations, friend connections, and interactive communication.",

    description:
      "Chatly is a full-stack messaging application designed to provide a smooth and interactive communication experience. The frontend is built with React and Vite, while the backend uses Node.js, Express, and MongoDB. The application integrates Socket.IO for real-time messaging and communication events, Better Auth for authentication support, and REST APIs for application features. Its modular architecture separates the frontend, backend, authentication, conversations, messages, and user management.",

    stack: [
      "React",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Axios",
      "Socket.IO",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],

    image: "/images/chatly.webp",

    liveUrl: "https://chatly-message.vercel.app/",

    repoUrl: "https://github.com/mdsolimansikder7/Chatly-message",

    challenges: [
      "Integrating real-time messaging with the frontend and backend.",
      "Organizing authentication, users, conversations, and messages into modular components.",
      "Managing client-server communication through REST APIs and Socket.IO.",
      "Building a responsive and interactive messaging interface.",
      "Configuring frontend and backend communication across deployed environments.",
    ],

    improvements: [
      "Improve message delivery reliability and reconnection handling.",
      "Add message search, pagination, and advanced conversation management.",
      "Strengthen authentication, authorization, and API security.",
      "Improve deployment configuration for persistent real-time connections.",
      "Add automated tests, accessibility improvements, and performance monitoring.",
    ],
  },

  {
    slug: "duotab-extension",
    name: "DuoTab",
    category: "Browser Extension",
    featured: "Microsoft Edge Add-on",

    summary:
      "A Microsoft Edge extension to manage multiple tab sessions with separate login experiences, save and reopen browser windows, and back up session data, all stored locally.",

    description:
      "DuoTab is a Manifest V3 extension for Microsoft Edge that helps you organize browser sessions from one simple popup. You can create one or many session tabs, each with its own login experience, so you can stay signed in to different accounts on the same website at the same time. Live sessions are listed in one place, and you can search saved sessions, save your current browser window, reopen it later and restore recently closed sessions. Session data can be exported and imported as JSON files for backup, without including cookie jars, and everything is stored locally in the browser. It includes dark and light themes and is built with vanilla HTML, CSS and JavaScript using Chromium extension APIs, with no build tools or external dependencies. DuoTab is published on the Microsoft Edge Add-ons store.",

    stack: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Chrome Extension APIs",
      "Manifest V3",
      "Browser Storage API",
      "Microsoft Edge Add-ons",
    ],

    image: "/images/duotab.webp",

    marketplaceUrl:
      "https://microsoftedge.microsoft.com/addons/detail/duotab/odofmkkkpgbalflhgbaifgfieheamdmm",

    repoUrl: "https://github.com/mdsolimansikder7/DuoTab-Extension",

    challenges: [
      "Giving each session tab its own login experience inside a single browser profile.",
      "Handling cookies per session, including HttpOnly cookie behavior that cannot be perfectly replicated.",
      "Working within Manifest V3 limits using a background service worker, content scripts and a popup.",
      "Making session data portable with JSON import and export, while keeping cookie jars out of exported files.",
      "Dealing with storage that is not fully isolated, such as IndexedDB, Cache Storage and service workers.",
      "Keeping OAuth, SSO and WebSocket based sites working with injected sessions.",
      "Building a clean popup UI with search and consistent dark and light themes.",
    ],

    improvements: [
      "Improve compatibility with OAuth, SSO and other modern authentication flows.",
      "Add stronger storage isolation for IndexedDB and Cache Storage.",
      "Add session names, colors, folders and tags for easier organization.",
      "Add keyboard shortcuts for creating and switching sessions.",
      "Add encrypted backups for exported session files.",
      "Publish to the Chrome Web Store and other Chromium browsers.",
    ],
  },

  {
    slug: "gearloop",
    name: "GearLoop",
    category: "Marketplace",
    featured: "Full-Stack Web App",

    summary:
      "An equipment rental marketplace that connects owners with renters across construction, photography, vehicles, agriculture, electronics and event gear, with secure Stripe payments.",

    description:
      "GearLoop is a full-stack rental marketplace where owners list equipment and renters book it by the day, week or month. Users can browse the full catalogue, filter by category such as construction, photography, vehicles and transportation, agriculture, electronics and event equipment, check availability, pick rental dates and save favorites. Payments are processed securely through Stripe, and bookings are confirmed automatically after a successful payment. Owner listings are reviewed by an admin before they go live, and featured and recently added equipment keep the home page fresh. Renters can also leave a star rating and review after a completed rental. The site also includes How It Works, About and Contact pages, and is deployed on Vercel.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "JWT",
      "Recharts",
      "Vercel",
    ],

    image: "/images/gearloop.webp",

    liveUrl: "https://gearloop-rent.vercel.app",

    repoUrl: "https://github.com/mdsolimansikder7/Gearloop",

    challenges: [
      "Designing a booking flow that checks availability and prevents overlapping rental dates.",
      "Integrating Stripe checkout and confirming bookings after a successful payment.",
      "Handling separate experiences for customers, owners and admins, including role based access.",
      "Building category filtering and search across a large equipment catalogue.",
      "Keeping equipment cards, prices and availability badges consistent across screen sizes.",
      "Deploying the frontend and backend and connecting them securely in production.",
    ],

    improvements: [
      "Add saved searches and availability alerts for equipment that is currently rented out.",
      "Add an in-app chat between owners and renters.",
      "Add delivery tracking and pickup reminders.",
      "Add map based search to find equipment near the renter.",
      "Add downloadable invoices and rental receipts for completed bookings.",
      "Add multi-language and multi-currency support.",
    ],
  },
];

export type MessageReply = {
  id: string;
  subject: string;
  body: string;
  sentAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  starred?: boolean;
  emailDelivered?: boolean;
  replies?: MessageReply[];
  createdAt: string;
};

export type PortfolioContent = {
  profile: ProfileData;
  hero: HeroData;
  about: AboutData;
  skillsSection: SkillsSectionData;
  journey: JourneyData;
  projects: Project[];
  contact: ContactSectionData;
  updatedAt?: string;
};

export const defaultPortfolioContent: PortfolioContent = {
  profile,
  hero: defaultHero,
  about: defaultAbout,
  skillsSection: defaultSkillsSection,
  journey: defaultJourney,
  projects,
  contact: defaultContactSection,
};