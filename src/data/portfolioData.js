// ============================================================================
// EDITABLE PORTFOLIO DATA FOR DELNA SAJU
// Replace placeholder skills, projects, certifications, and links below
// with your actual details anytime.
// ============================================================================

export const personalInfo = {
  name: "DELNA SAJU",
  shortLogo: "DELNA.DEV",
  greeting: "HELLO, I'M",
  tagline: "Building Ideas Into Digital Experiences.",
  subtitle: "Computer Science Engineering Student | Aspiring Developer | Tech Enthusiast",
  intro:
    "Passionate about technology, creative problem-solving, and building meaningful digital experiences. Always curious, always learning, always creating.",
  typingRoles: [
    "Computer Science Engineering Student",
    "Aspiring Full-Stack Developer",
    "Creative Problem Solver",
    "Tech Enthusiast & Builder",
  ],
  // Optional: set profileImage to a URL or "/images/your-photo.jpg" to replace the futuristic holographic avatar
  profileImage: null,
  email: "delnasaju@example.com", // Replace with your actual email
  location: "Kerala, India",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const aboutData = {
  heading: "A LITTLE ABOUT ME",
  paragraphs: [
    "I'm Delna Saju, a Computer Science Engineering student at Amal Jyothi College of Engineering. I enjoy exploring the world of technology, learning new programming concepts, and transforming creative ideas into practical solutions.",
    "I believe in continuous learning, experimenting with new technologies, and growing through every challenge.",
  ],
  highlights: [
    {
      title: "Curious Learner",
      description:
        "Constantly exploring emerging technologies, computer science fundamentals, and modern engineering practices.",
      accent: "purple",
      iconName: "Sparkles",
    },
    {
      title: "Creative Thinker",
      description:
        "Approaching technical challenges with fresh perspectives to craft intuitive and impactful digital solutions.",
      accent: "blue",
      iconName: "Lightbulb",
    },
    {
      title: "Future Innovator",
      description:
        "Driven to build meaningful software that bridges imagination, clean engineering, and real-world utility.",
      accent: "purple",
      iconName: "Rocket",
    },
  ],
};

// Editable placeholder skills organized by the 6 requested categories
export const skillCategories = [
  {
    category: "Programming Languages",
    accent: "purple",
    iconName: "Code2",
    skills: [
      { name: "C / C++", level: "Placeholder • Edit Me" },
      { name: "Python", level: "Placeholder • Edit Me" },
      { name: "Java", level: "Placeholder • Edit Me" },
      { name: "JavaScript", level: "Placeholder • Edit Me" },
    ],
  },
  {
    category: "Frontend Development",
    accent: "blue",
    iconName: "Layout",
    skills: [
      { name: "HTML5 & CSS3", level: "Placeholder • Edit Me" },
      { name: "React.js", level: "Placeholder • Edit Me" },
      { name: "Tailwind CSS", level: "Placeholder • Edit Me" },
      { name: "Responsive UI", level: "Placeholder • Edit Me" },
    ],
  },
  {
    category: "Backend Development",
    accent: "purple",
    iconName: "Server",
    skills: [
      { name: "Node.js", level: "Placeholder • Edit Me" },
      { name: "Express.js", level: "Placeholder • Edit Me" },
      { name: "REST APIs", level: "Placeholder • Edit Me" },
      { name: "Authentication", level: "Placeholder • Edit Me" },
    ],
  },
  {
    category: "Database",
    accent: "blue",
    iconName: "Database",
    skills: [
      { name: "MySQL", level: "Placeholder • Edit Me" },
      { name: "MongoDB", level: "Placeholder • Edit Me" },
      { name: "PostgreSQL", level: "Placeholder • Edit Me" },
      { name: "Firebase", level: "Placeholder • Edit Me" },
    ],
  },
  {
    category: "Tools & Technologies",
    accent: "purple",
    iconName: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Placeholder • Edit Me" },
      { name: "VS Code", level: "Placeholder • Edit Me" },
      { name: "Linux Basics", level: "Placeholder • Edit Me" },
      { name: "Figma / UI", level: "Placeholder • Edit Me" },
    ],
  },
  {
    category: "Soft Skills",
    accent: "blue",
    iconName: "Users",
    skills: [
      { name: "Problem Solving", level: "Core Strength" },
      { name: "Team Collaboration", level: "Core Strength" },
      { name: "Adaptability", level: "Core Strength" },
      { name: "Communication", level: "Core Strength" },
    ],
  },
];

// Editable placeholder projects — replace image, title, description, tech, and links with your own
export const projectsData = [
  {
    id: "project-1",
    title: "NeuralTask — Smart Workspace",
    badge: "Placeholder Project 01",
    description:
      "A futuristic productivity and task orchestration concept featuring intelligent prioritization, dark glassmorphic UI, and real-time progress analytics.",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/yourusername/neuraltask",
    liveUrl: "https://example.com/neuraltask",
    previewVariant: "neural",
    image: null, // Optional: "/images/your-project-1.png"
  },
  {
    id: "project-2",
    title: "CyberPulse — System Telemetry",
    badge: "Placeholder Project 02",
    description:
      "A sleek real-time monitoring dashboard prototype designed to visualize system health, latency metrics, and automated alert streams with neon data aesthetics.",
    technologies: ["Python", "React", "REST API", "PostgreSQL"],
    githubUrl: "https://github.com/yourusername/cyberpulse",
    liveUrl: "https://example.com/cyberpulse",
    previewVariant: "telemetry",
    image: null,
  },
  {
    id: "project-3",
    title: "AetherCode — Collaborative Studio",
    badge: "Placeholder Project 03",
    description:
      "An interactive developer collaboration space concept built for seamless code sharing, live markdown notes, and instant project prototyping.",
    technologies: ["JavaScript", "Express", "WebSockets", "Tailwind"],
    githubUrl: "https://github.com/yourusername/aethercode",
    liveUrl: "https://example.com/aethercode",
    previewVariant: "studio",
    image: null,
  },
];

export const educationData = [
  {
    institution: "Amal Jyothi College of Engineering",
    course: "Bachelor of Technology – Computer Science and Engineering",
    status: "Currently Pursuing",
    location: "Kanjirappally, Kerala",
    description:
      "Building a strong foundation in algorithms, data structures, software engineering, and modern computing systems while actively participating in technical communities.",
    highlights: [
      "Core CS & Engineering Curriculum",
      "Hands-on Coding & Project Labs",
      "Technical Events & Peer Learning",
    ],
  },
  // Add previous education (e.g., Higher Secondary) here if desired
  {
    institution: "Higher Secondary Education (Editable)",
    course: "Computer Science / Science Stream",
    status: "Completed",
    location: "Kerala, India",
    description:
      "Placeholder entry — customize with your school name, stream, and graduation year.",
    highlights: ["Mathematics & Computer Science", "Academic Foundation"],
  },
];

export const certificationsData = [
  {
    category: "Technical Certification",
    title: "Add Your Certification Title",
    issuer: "Issuing Organization (e.g., Coursera / NPTEL / AWS)",
    date: "Year / Month",
    description:
      "Placeholder card for your technical certifications. Easily update with credential IDs or verification links.",
    accent: "purple",
    iconName: "Award",
  },
  {
    category: "Workshop",
    title: "Add Workshop Attended",
    issuer: "Organizer / Tech Community",
    date: "Year / Month",
    description:
      "Highlight hands-on technical workshops, bootcamps, or developer sessions you have participated in.",
    accent: "blue",
    iconName: "Cpu",
  },
  {
    category: "Hackathon",
    title: "Add Hackathon Experience",
    issuer: "Hackathon Name / Institution",
    date: "Year / Month",
    description:
      "Showcase hackathons, rapid prototyping sprints, team roles, or problem statements you tackled.",
    accent: "purple",
    iconName: "Terminal",
  },
  {
    category: "Technical Event",
    title: "Add Technical Event",
    issuer: "College / Tech Fest",
    date: "Year / Month",
    description:
      "Record coding contests, symposiums, paper presentations, or IEEE / CSI technical activities.",
    accent: "blue",
    iconName: "Zap",
  },
  {
    category: "Academic Achievement",
    title: "Add Academic Achievement",
    issuer: "Amal Jyothi College of Engineering",
    date: "Year / Month",
    description:
      "Add academic honors, scholarships, dean's list recognitions, or project accolades here.",
    accent: "purple",
    iconName: "Trophy",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername", // Replace with your GitHub URL
    handle: "@yourusername",
    iconName: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourusername", // Replace with your LinkedIn URL
    handle: "in/delna-saju",
    iconName: "Linkedin",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/yourusername", // Replace with your Instagram URL
    handle: "@yourusername",
    iconName: "Instagram",
  },
  {
    name: "Email",
    url: "mailto:delnasaju@example.com", // Replace with your Email
    handle: "delnasaju@example.com",
    iconName: "Mail",
  },
];
