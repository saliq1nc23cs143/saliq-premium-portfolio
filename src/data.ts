/**
 * SINGLE SOURCE OF TRUTH FOR ALL SITE CONTENT.
 * Edit the text here — no component changes are needed to update copy,
 * projects, certifications or contact details.
 */

export const profile = {
  name: "SHEIKH SALIQ RIZWAN",
  shortName: "SR",
  role: "Graduate Engineer Trainee | Software Engineer | Data Analytics | AI",
  roleParts: ["Graduate Engineer Trainee", "Software Engineer", "Data Analytics", "AI"],
  headlineLines: ["Building Intelligent Solutions.", "Turning Ideas Into Impact."],
  intro:
    "I am a Computer Science Engineering student passionate about software development, data analytics, and artificial intelligence. I enjoy building practical technology solutions, transforming data into meaningful insights, and exploring innovative ideas that solve real-world problems.",
  /** Availability label — change or set to null to hide it. */
  availability: "Open to Opportunities" as string | null,
  photo: "/portrait.webp",
  /** Local file generated into /public — replace it with your own PDF any time. */
  resume: "/resume.pdf",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const about = {
  title: "Beyond the Code",
  paragraphs: [
    "I am SHEIKH SALIQ RIZWAN, a Computer Science and Engineering student at Nagarjuna College of Engineering and Technology, Bengaluru.",
    "My interests include software engineering, full-stack development, data analytics, artificial intelligence, and building technology-driven solutions.",
    "Through internships, projects, and hackathons, I have developed experience working with programming, dashboards, data processing, application development, and problem-solving.",
    "I believe in continuous learning, practical experimentation, and creating solutions that deliver meaningful value.",
  ],
  cards: [
    { label: "Location", value: "Bengaluru, Karnataka, India" },
    { label: "Education", value: "B.Tech — Computer Science and Engineering" },
    { label: "College", value: "Nagarjuna College of Engineering and Technology" },
    { label: "Graduation", value: "2027" },
    { label: "Last Semester SGPA", value: "8.2 / 10" },
  ],
};

export const stats: { value: number; suffix: string; prefix?: string; label: string }[] = [
  { value: 25, suffix: "+", label: "Technical Certifications" },
  { value: 2, suffix: "", label: "Internship Experiences" },
  { value: 3, suffix: "rd", label: "Place — Srishti Hackathon" },
  { value: 6, suffix: "", label: "Featured Projects" },
];

export type SkillGroup = {
  title: string;
  caption: string;
  icon: "code" | "layout" | "chart" | "brain" | "database" | "tool" | "compass";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    caption: "Core languages I build and analyse with.",
    icon: "code",
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    title: "Web Development",
    caption: "Interfaces, services and integrations.",
    icon: "layout",
    items: ["HTML5", "CSS3", "React.js", "Node.js", "REST APIs"],
  },
  {
    title: "Data Analytics & Visualization",
    caption: "Turning raw data into decisions.",
    icon: "chart",
    items: ["Microsoft Excel", "Power BI", "NumPy", "Matplotlib", "Power Query", "Power Pivot"],
  },
  {
    title: "AI & Machine Learning",
    caption: "Models, vision and generative systems.",
    icon: "brain",
    items: ["Generative AI", "Large Language Models (LLMs)", "Machine Learning", "Scikit-learn", "OpenCV"],
  },
  {
    title: "Databases",
    caption: "Structured and document storage.",
    icon: "database",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Development",
    caption: "Shipping, testing and containerising.",
    icon: "tool",
    items: ["Git", "GitHub", "Docker", "Docker Compose", "pytest", "Visual Studio Code"],
  },
  {
    title: "Core Concepts",
    caption: "Fundamentals behind good software.",
    icon: "compass",
    items: [
      "Object-Oriented Programming",
      "Data Structures",
      "Software Development Life Cycle",
      "Problem Solving",
    ],
  },
];

export const experience = [
  {
    role: "Data Analysis Intern",
    company: "Cognifyz Technologies",
    period: "October 2025 – January 2026",
    tag: "Internship",
    summary: "Transformed raw datasets into insights that supported business reporting.",
    points: [
      "Transformed raw datasets into actionable insights using Python and Excel.",
      "Supported data-driven decision-making through analysis.",
      "Presented analytical findings to stakeholders.",
      "Contributed to business reporting and planning.",
    ],
  },
  {
    role: "Data Visualization Intern",
    company: "CodeAlpha",
    period: "May 2025 – November 2025",
    tag: "Internship",
    summary: "Built dashboards that made complex datasets accessible to non-technical teams.",
    points: [
      "Built interactive dashboards to make complex datasets accessible to non-technical teams.",
      "Prepared data-driven reports and visual materials.",
      "Supported data literacy initiatives.",
      "Worked on presenting analytical information in a clear and understandable format.",
    ],
  },
];

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tech: string[];
  status?: string;
  github?: string;
  visual: "analytics" | "trends" | "eco" | "fraud" | "forecast" | "vision";
  accent: "gold" | "azure";
};

export const projects: Project[] = [
  {
    id: "datasphere-ai",
    number: "01",
    title: "DATASPHERE AI",
    subtitle: "AI-Assisted Data Analytics Platform",
    description:
      "An AI-assisted analytics platform designed to transform raw datasets into meaningful insights through an integrated full-stack application.",
    features: [
      "User registration and authentication.",
      "Role-based access control.",
      "Administrative dashboard.",
      "Audit logging.",
      "Data analytics workflows.",
      "Python REST API integration.",
      "Automated testing and linting.",
      "Docker Compose containerization.",
    ],
    tech: ["React.js", "Python", "REST APIs", "Docker", "Docker Compose", "pytest", "Git", "GitHub"],
    status: "Building",
    github: "https://github.com/saliq1nc23cs143/datasphere-ai",
    visual: "analytics",
    accent: "gold",
  },
  {
    id: "brand-trend-intelligence",
    number: "02",
    title: "BRAND TREND INTELLIGENCE",
    subtitle: "E-Commerce Data Pipeline & Dashboard",
    description:
      "An ongoing project focused on building a real-time, AI-powered analytics platform to track shopping trends across multiple e-commerce and social media platforms.",
    features: [
      "Public data collection across multiple platforms.",
      "Shopping trend tracking.",
      "Data visualization.",
      "Trend analysis.",
      "Forecasting.",
      "AI-powered analytics.",
    ],
    tech: ["Python", "Data Pipelines", "Power BI", "Forecasting", "AI Analytics"],
    status: "Ongoing · platform integrations in progress",
    visual: "trends",
    accent: "azure",
  },
  {
    id: "eco-ledger",
    number: "03",
    title: "ECO-LEDGER",
    subtitle: "Sustainable Development Project",
    description:
      "An inclusive waste management solution designed to help communities report waste without requiring smartphones or internet access.",
    features: [
      "IVR-based reporting.",
      "USSD-based reporting.",
      "Inclusive community participation.",
      "Technology-driven waste management.",
    ],
    tech: ["IVR", "USSD", "Community Tech", "SDG 11"],
    status: "Hackathon project",
    visual: "eco",
    accent: "gold",
  },
  {
    id: "fraud-detection",
    number: "04",
    title: "MULTI-CHANNEL FRAUD DETECTION",
    subtitle: "Real-Time Risk Scoring System",
    description:
      "A Python-based fraud-risk detection system designed to combine suspicious signals from UPI transactions, phishing emails, and scam-call text into a unified risk score.",
    features: [
      "Multi-channel fraud signal analysis.",
      "Risk scoring.",
      "Suspicious activity identification.",
      "Live dashboard concept.",
    ],
    tech: ["Python", "Risk Scoring", "Data Processing", "Dashboard"],
    visual: "fraud",
    accent: "azure",
  },
  {
    id: "course-demand-forecasting",
    number: "05",
    title: "COURSE DEMAND FORECASTING",
    subtitle: "Excel Business Intelligence Dashboard",
    description:
      "An Excel-based dashboard designed to analyze historical course enrollment data and identify enrollment trends and future demand.",
    features: [
      "Excel dashboards.",
      "Pivot Tables.",
      "Data visualization.",
      "Enrollment trend analysis.",
      "Demand forecasting.",
    ],
    tech: ["Microsoft Excel", "Pivot Tables", "Power Query", "Forecasting"],
    visual: "forecast",
    accent: "gold",
  },
  {
    id: "defense-system-prototype",
    number: "06",
    title: "DEFENSE SYSTEM PROTOTYPE",
    subtitle: "Real-Time Object Detection",
    description:
      "A prototype developed using Python, OpenCV, and IoT sensors for real-time object detection.",
    features: [
      "Real-time object detection.",
      "OpenCV-based computer vision.",
      "IoT sensor integration.",
      "Prototype monitoring interface.",
    ],
    tech: ["Python", "OpenCV", "IoT Sensors"],
    visual: "vision",
    accent: "azure",
  },
];

export const achievements = [
  {
    title: "Srishti Hackathon",
    award: "3rd Place",
    context: "among 160 competing teams",
    detail:
      "Recognised for Eco-Ledger, an inclusive waste management solution built under hackathon time constraints.",
    points: ["Team project", "Inclusive technology", "160 competing teams"],
    icon: "trophy" as const,
  },
  {
    title: "Cricket Leadership",
    award: "Team Captain",
    context: "Inter-college tournament victory, Bengaluru",
    detail:
      "Captained the college cricket team to an inter-college tournament victory in Bengaluru.",
    points: [
      "Leading Wicket-Taker",
      "Man of the Match",
      "Tournament prize: ₹50,000 and trophy",
    ],
    icon: "medal" as const,
  },
];

export const certifications = {
  heading: "Continuous Learning. Practical Growth.",
  count: "25+",
  note: "Certifications earned across data analytics, programming and developer tooling. Individual certificate details can be added here as they are collected.",
  organisations: [
    { name: "Oracle", topics: ["Python", "Programming Foundations"] },
    { name: "Microsoft", topics: ["Excel", "Power BI"] },
    { name: "Cisco", topics: ["Networking Fundamentals"] },
    { name: "Deloitte", topics: ["Data & Analytics"] },
    { name: "GitHub", topics: ["Git & GitHub Fundamentals"] },
  ],
  topics: ["Python", "Excel", "Power BI", "Git & GitHub Fundamentals"],
};

export const education = [
  {
    institution: "Nagarjuna College of Engineering and Technology",
    degree: "B.Tech — Computer Science and Engineering",
    period: "2023 – 2027",
    location: "Bengaluru, Karnataka, India",
    metrics: ["Last semester SGPA: 8.2 / 10"],
  },
];

export const languages = ["English", "Urdu", "Kashmiri"];

export const contact = {
  headline: "Have an Idea? Let's Build Something Meaningful.",
  supporting:
    "I am always interested in connecting with people, exploring opportunities, collaborating on innovative ideas, and building impactful technology solutions.",
  email: "saliqrizwan67@gmail.com",
  phone: "+91 7006481769",
  phoneHref: "+917006481769",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/saliq-rizwan-369ab3340",
  github: "https://github.com/saliq1nc23cs143",
};

export const footer = {
  tagline: "Designed with purpose. Built with curiosity.",
};
