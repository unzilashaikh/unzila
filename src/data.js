// Sara content yahan se change hota hai. Sirf is file ko edit karo.

export const profile = {
  name: "Unzila Sheikh",
  location: "Karachi, Pakistan",
  status: "Open to work",
  intro:
    "I'm a backend developer who also builds web frontends and mobile apps. I spent eight months building APIs at Richmond Tech Group, then interned as a frontend developer at MTech Solution.",
  about:
    "I like turning ideas into things that work: a clean API on the server, a tidy interface on the screen, and an app in your pocket. I'm currently learning Flutter and Firebase at Aptech and shipping small projects on GitHub as I go.",
  email: "unzilasheikhh@gmail.com",
  phoneDisplay: "+92 327 1055360",
  whatsapp: "923271055360",
  links: [
    { label: "GitHub", href: "https://github.com/unzilashaikh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/unzila-shaikh-2000ba2b1/" },
  ],
};

export const stats = [
  { to: 8, label: "months as a backend developer" },
  { to: 3, label: "year software engineering diploma" },
  { to: 6, label: "projects you can see below" },
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "MTech Solution",
    type: "Remote internship",
    period: "Sep 2026 – Oct 2026",
    length: "2 weeks",
    points: [
      "Built responsive screens in React from design references.",
      "Connected interface components to existing APIs and handled loading and error states.",
      "Worked remotely with the team and fixed UI issues from review feedback.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Richmond Tech Group",
    type: "Full-time",
    period: "Jun 2025 – Jan 2026",
    length: "8 months",
    points: [
      "Designed and built REST APIs used by web and mobile clients.",
      "Modeled databases and wrote the queries behind core features.",
      "Added authentication, validation and error handling to keep services reliable.",
      "Fixed production bugs and improved slow endpoints.",
    ],
  },
];

export const education = {
  degree: "Advanced Diploma in Software Engineering",
  school: "Aptech",
  period: "Aug 2023 – Nov 2026",
  length: "3 years",
  status: "Completed",
  about:
    "A three-year program in software development. Along the way I worked with web technologies, PHP and MySQL, and Flutter with Firebase.",
};

// Videos: public/videos/ mein hain
export const featured = [
  {
    title: "EarthScape",
    kind: "Climate data platform",
    about:
      "A climate intelligence platform for Pakistan. A public website explains the trends, and a private dashboard lets admins and analysts upload climate data, explore charts for eight cities, and view forecasts and alerts.",
    points: [
      "Login with separate admin and analyst roles",
      "CSV upload and charts for temperature, humidity and rainfall",
      "Trend forecasts from machine learning and anomaly alerts",
      "Large datasets processed with Hadoop and MapReduce",
    ],
    stack: "Python, Hadoop, MapReduce, machine learning",
    video: "/videos/earthscape.mp4",
    poster: "/videos/earthscape.jpg",
  },
  {
    title: "WebAI",
    kind: "AI tool website",
    about:
      "A website for an AI content tool. It shows what the tool can do: chat with an expert, generate images, write blog posts, create video and speech, plus pricing and sign-up screens.",
    points: [
      "Dark, modern landing page with animated feature sections",
      "Template library for emails, social posts and website copy",
      "Pricing, login and sign-up flows",
      "Fully responsive layout",
    ],
    stack: "HTML, CSS, JavaScript",
    video: "/videos/webai.mp4",
    poster: "/videos/webai.jpg",
  },
];

export const projects = [
  {
    title: "Coinvert",
    about: "Currency exchange and money transfer app with live rates, alerts, charts, news and an admin panel.",
    stack: "Flutter, Dart, Firebase",
    href: "https://github.com/unzilashaikh/coinvert",
  },
  {
    title: "LuxuryStay",
    about: "Hotel management system with a public booking website and separate portals for admin, reception, housekeeping and guests.",
    stack: "JavaScript, full stack",
    href: "https://github.com/unzilashaikh/luxurystay",
  },
  {
    title: "Desi Food Corner",
    about: "A food website built with JavaScript. Edit this line to describe what it does.",
    stack: "JavaScript",
    href: "https://github.com/unzilashaikh/desi-food-corner",
  },
  {
    title: "Bookstore",
    about: "A bookstore app built with Dart. Edit this line to describe what it does.",
    stack: "Dart",
    href: "https://github.com/unzilashaikh/bookstore",
  },
];

export const skills = [
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "PHP", "MySQL", "Authentication"] },
  { group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "GSAP"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Firebase"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
];
