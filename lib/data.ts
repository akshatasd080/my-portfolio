export const profile = {
  name: "Akshat Saxena",
  firstName: "Akshat",
  lastName: "Saxena",
  role: "Data Analyst / Flutter Developer",
  location: "Ghaziabad, Uttar Pradesh",
  availability: "Open to full-time roles",
  email: "akshatasd080@gmail.com",
  phone: "+91 9999664586",
  phoneHref: "tel:+919999664586",
  linkedin: "https://www.linkedin.com/in/akshat-saxena-454a8a250",
  resume: "/Akshat_cv.pdf",
  photo: "/akshat.jpg",
  summary:
    "Data Analyst / Flutter Developer with 1+ year of professional experience in data analysis, visualization, and cross-platform mobile application development. Skilled in SQL, PostgreSQL, MongoDB, Power BI, and Chart.js for data analysis, reporting, and dashboard development. Experienced in building production-ready mobile applications using Flutter and Dart, with apps published on the Google Play Store. Proficient in REST API integration, Provider state management, responsive UI development, and Role-Based Access Control (RBAC). Additionally familiar with JavaScript, React.js, Node.js, and enterprise CRM/HRMS solutions.",
};

export const stats = [
  { value: "2+", label: "Play Store apps" },
  { value: "1+", label: "Years building" },
  { value: "2", label: "Companies" },
  { value: "15+", label: "Tools & skills" },
];

export const highlights = [
  { title: "Flutter", subtitle: "Mobile Development" },
  { title: "Data Analytics", subtitle: "SQL · Power BI · Chart.js" },
  { title: "Dashboards", subtitle: "Insights & Reporting" },
  { title: "Play Store", subtitle: "Production Apps Shipped" },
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
    title: "Data analysis & reporting",
    body: "SQL and PostgreSQL analysis to track KPIs, generate insights, and support data-driven decisions across business operations.",
  },
  {
    title: "Interactive dashboards",
    body: "Power BI and Chart.js visualizations for leads, project progress, operational performance, and live business analytics.",
  },
  {
    title: "Cross-platform mobile",
    body: "Production Flutter apps with Material Design, responsive UI, Provider state management, and Google Play Store releases.",
  },
  {
    title: "API-driven enterprise apps",
    body: "REST integration for auth, lead management, workflows, installation monitoring, and real-time project status — with RBAC.",
  },
];

export const projects = [
  {
    index: "01",
    title: "IMT Solar 360",
    subtitle: "Solar CRM · billing & operations",
    tags: ["Flutter", "Dart", "REST API", "PostgreSQL"],
    live: true,
    theme: "solar" as const,
    screens: [
      { src: "/screens/imt360-billbook.png", alt: "IMT Solar 360 Billbook dashboard" },
      { src: "/screens/imt360-sales.png", alt: "IMT Solar 360 sales and billing" },
    ],
    points: [
      "Mobile CRM for managing solar customers, quotations, orders, billing, and payments; integrated Green Energy and Bill Book modules with backend APIs.",
      "Worked with business data using PostgreSQL to analyze sales, customer records, billing, and payment information; supported data reporting and business performance tracking.",
      "Successfully published on the Google Play Store for production use.",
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
    title: "Family Tree",
    subtitle: "Our family · our roots · forever",
    tags: ["Flutter", "Dart", "REST API", "Responsive UI"],
    live: true,
    theme: "family" as const,
    screens: [
      { src: "/screens/family-tree.png", alt: "Family Tree diagram view" },
    ],
    points: [
      "Interactive family diagram with parent-child, spouse, and sibling relationships across Complete Tree and My Circle views.",
      "Search by name or mobile, view-as perspective switching, and member profiles with quick-add links.",
      "Production Flutter app built at Immortal Technovation and published on the Google Play Store.",
    ],
  },
  {
    index: "04",
    title: "IMT HRMS",
    subtitle: "People ops & workforce metrics",
    tags: ["Flutter", "Dart", "REST API", "PostgreSQL"],
    live: false,
    theme: "hrms" as const,
    screens: [
      { src: "/screens/hrms-home.png", alt: "HRMS attendance home" },
      { src: "/screens/hrms-menu.png", alt: "HRMS navigation menu" },
    ],
    points: [
      "Enhanced an existing HRMS by adding new modules, improving UI, and integrating REST APIs for employee management, attendance, and workflows.",
      "Worked on employee and attendance data analysis to track workforce metrics, monitor records, and support operational reporting.",
    ],
  },
  {
    index: "05",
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
    index: "06",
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
    role: "Flutter Developer / Data Analytics",
    period: "Nov 2025 — Present",
    place: "Ghaziabad, Uttar Pradesh",
    bullets: [
      "Developed production-level apps including IMT Solar 360 (Solar CRM), Family Tree, HRMS, and ATHENAA (kiosk printing machine), published on the Google Play Store.",
      "Integrated REST APIs for authentication, lead management, workflow tracking, installation monitoring, and real-time project status updates using Dart and JavaScript.",
      "Analyzed business data with SQL and PostgreSQL to generate insights, track key performance metrics, and support data-driven decision-making.",
      "Built interactive dashboards and data visualizations with Chart.js to monitor leads, project progress, and operational performance.",
    ],
  },
  {
    company: "4C PLUS",
    role: "Software Engineer",
    period: "Jul 2025 — Nov 2025",
    place: "Vaishali, Ghaziabad",
    bullets: [
      "Developed responsive dashboard interfaces using HTML, CSS, JavaScript, and Chart.js for client-specific web applications.",
      "Built interactive data visualization components to display real-time business analytics and reports.",
      "Improved dashboard performance and user experience by optimizing chart rendering and responsive layouts.",
    ],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Dart", "JavaScript", "SQL"],
  },
  {
    label: "Mobile & Web",
    items: ["Flutter", "Android", "Material Design", "Responsive UI", "React.js", "HTML", "CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "REST API Integration", "JSON Parsing"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    label: "Dev Tools",
    items: ["Power BI", "Chart.js", "Git", "GitHub", "Postman", "VS Code", "Figma", "MS Office"],
  },
];

export const education = [
  {
    school: "IMS Ghaziabad University Courses Campus",
    credential: "Bachelor of Computer Applications (BCA)",
    period: "2022 — 2025",
  },
];

export const certifications: string[] = [];

export const awards: {
  title: string;
  org: string;
  image: string;
  detail: string;
}[] = [];
