export const profile = {
  name: "Akshat Saxena",
  firstName: "Akshat",
  lastName: "Saxena",
  role: "Flutter Developer",
  location: "Ghaziabad, Uttar Pradesh",
  availability: "Open to full-time roles",
  email: "akshatasd080@gmail.com",
  phone: "+91 9999664586",
  phoneHref: "tel:+919999664586",
  linkedin: "https://www.linkedin.com/in/akshat-saxena-454a8a250",
  resume: "/Akshat_cv.pdf",
  summary:
    "Flutter Developer with 1+ year of professional experience building scalable cross-platform mobile applications. I design enterprise CRM and HRMS systems, implement role-based access, integrate REST APIs, and ship production apps to the Google Play Store.",
};

export const stats = [
  { value: "5+", label: "Shipped products" },
  { value: "1+", label: "Years building" },
  { value: "2", label: "Play Store apps" },
  { value: "20+", label: "Tools & skills" },
];

export const highlights = [
  { title: "Flutter", subtitle: "Mobile Development" },
  { title: "Clean Code", subtitle: "Scalable & Maintainable" },
  { title: "Team Player", subtitle: "Collaborative Mindset" },
  { title: "Problem Solver", subtitle: "Builds Real Solutions" },
];

export const nav = [
  { href: "#about", label: "About", index: "01" },
  { href: "#work", label: "Work", index: "02" },
  { href: "#experience", label: "Experience", index: "03" },
  { href: "#skills", label: "Skills", index: "04" },
  { href: "#contact", label: "Contact", index: "05" },
];

export const capabilities = [
  {
    title: "Cross-platform mobile",
    body: "Production Flutter apps with Material Design, responsive layouts, and consistent UX across Android devices.",
  },
  {
    title: "Enterprise workflows",
    body: "CRM and HRMS systems covering sales, verification, installation, attendance, and administration.",
  },
  {
    title: "Secure access control",
    body: "Role-based permissions for managers, field teams, and admins so the right people see the right data.",
  },
  {
    title: "API-driven products",
    body: "REST integration for auth, leads, billing, tracking, and live project status — with clean, maintainable Dart.",
  },
];

export const projects = [
  {
    index: "01",
    title: "IMT Solar 360",
    subtitle: "Solar business operating system",
    tags: ["Flutter", "Dart", "REST API", "PostgreSQL"],
    live: true,
    theme: "solar" as const,
    screens: [
      { src: "/screens/imt360-billbook.png", alt: "IMT Solar 360 Billbook dashboard" },
      { src: "/screens/imt360-sales.png", alt: "IMT Solar 360 sales and billing" },
    ],
    points: [
      "Mobile CRM for customers, quotations, orders, billing, and payments.",
      "Green Energy and Bill Book modules to run solar operations in one place.",
      "Shipped to Google Play Store for production use.",
    ],
  },
  {
    index: "02",
    title: "Solar CRM",
    subtitle: "Lead-to-installation workflow",
    tags: ["Flutter", "RBAC", "REST API", "PostgreSQL"],
    live: true,
    theme: "crm" as const,
    screens: [
      { src: "/screens/solar-crm-map.png", alt: "Solar CRM Green Energy state map" },
      { src: "/screens/solar-crm-menu.png", alt: "Solar CRM Green Energy navigation" },
    ],
    points: [
      "Enterprise CRM automating the solar lifecycle from lead to project close.",
      "RBAC, lead management, installation monitoring, and live status updates.",
      "Published on the Google Play Store.",
    ],
  },
  {
    index: "03",
    title: "HRMS Platform",
    subtitle: "People operations, rebuilt",
    tags: ["Flutter", "REST API", "Workflows"],
    live: false,
    theme: "hrms" as const,
    screens: [
      { src: "/screens/hrms-home.png", alt: "HRMS attendance home" },
      { src: "/screens/hrms-menu.png", alt: "HRMS navigation menu" },
    ],
    points: [
      "New modules and a cleaner interface on an existing HR management system.",
      "API integration for employees, attendance, and operational workflows.",
      "Production bug fixes and performance work used by internal teams.",
    ],
  },
  {
    index: "04",
    title: "Chitragupt Peeth",
    subtitle: "Temple services for devotees",
    tags: ["Flutter", "Auth", "Responsive UI"],
    live: false,
    theme: "temple" as const,
    screens: [
      { src: "/screens/peeth-login.png", alt: "Chitragupt Peeth login screen" },
    ],
    points: [
      "Digital services for devotees of Shree Chitragupt Peeth.",
      "Secure authentication with temple info, donations, Aarti schedules, and contacts.",
      "Designed for accessibility and everyday engagement.",
    ],
  },
  {
    index: "05",
    title: "Task Management",
    subtitle: "Multi-tenant work tracking",
    tags: ["Flutter", "RBAC", "REST API"],
    live: false,
    theme: "tasks" as const,
    screens: [
      { src: "/screens/task-login.png", alt: "Task Manager sign in screen" },
    ],
    points: [
      "Multi-tenant app with company-specific authentication.",
      "Roles for Managers, Team Leads, and Executives.",
      "Assignment, progress tracking, and real-time status updates.",
    ],
  },
];

export const experience = [
  {
    company: "Immortal Technovation",
    role: "Flutter Developer",
    period: "Nov 2025 — Present",
    place: "Ghaziabad",
    bullets: [
      "Shipped a production Solar CRM to the Google Play Store.",
      "Built a department workflow covering Sales, Verification, Installation, and Administration.",
      "Implemented RBAC and REST APIs for auth, leads, tracking, and live project status.",
      "Improved HRMS with new screens, API work, features, and production fixes.",
      "Collaborated with backend, QA, and business teams to ship stable releases.",
    ],
  },
  {
    company: "4C PLUS",
    role: "Software Engineer",
    period: "Jul 2025 — Nov 2025",
    place: "Vaishali, Ghaziabad",
    bullets: [
      "Built responsive dashboards with HTML, CSS, JavaScript, and Chart.js.",
      "Created interactive visualizations for live business analytics.",
      "Improved chart performance and layout across screen sizes.",
      "Worked with cross-functional teams from UI through deployment.",
    ],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Dart", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    label: "Mobile",
    items: ["Flutter", "Android", "Material Design", "Responsive UI"],
  },
  {
    label: "Architecture",
    items: ["Provider", "REST APIs", "JSON parsing", "RBAC"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "Power BI", "Chart.js"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Figma"],
  },
];

export const education = [
  {
    school: "IMS Ghaziabad University Courses Campus",
    credential: "Bachelor of Computer Applications (BCA)",
    period: "2022 — 2025",
  },
  {
    school: "C.S.H.P Public School",
    credential: "CBSE — Class XII",
    period: "2022",
  },
];

export const certifications = [
  "Machine Learning with Python — Coursera",
  "Data Science (AI / ML) Academy — IIT Kanpur",
  "Data Analysis with Python — Coursera",
  "Software Engineer Trainee — 4C PLUS",
  "Full Stack Developer Trainee — Immortal Technovation",
];

export const awards = [
  {
    title: "Star of the Month",
    org: "Immortal Technovation",
    detail:
      "Recognized for outstanding performance, consistent contribution, and delivery on production Flutter products.",
  },
];
