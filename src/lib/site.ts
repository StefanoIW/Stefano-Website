export type Locale = "id" | "en";

export type LocalizedText = Record<Locale, string>;

export type CuratedProject = {
  id: number;
  name: string;
  category: LocalizedText;
  description: LocalizedText;
  tags: string[];
  url: string | null;
  homepage: string | null;
  source: "case-study" | "legacy";
  featured?: boolean;
};

export type ServiceItem = {
  title: LocalizedText;
  description: LocalizedText;
  bullets: LocalizedText[];
};

export type TimelineEntry = {
  year: string;
  title: LocalizedText;
  place: LocalizedText;
  description: LocalizedText;
};

export const GITHUB_USERNAME =
  process.env.GITHUB_USERNAME || process.env.NEXT_PUBLIC_GITHUB_USERNAME || "StefanoIW";

export const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL || "stefanoindrawibowo04@gmail.com";
export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/stfnooo/";
export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/6282229617675";
export const PROFILE_IMAGE_SRC =
  process.env.NEXT_PUBLIC_PROFILE_IMAGE_URL || "/fotosaya-min.jpg";

export const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    icon: "frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "backend",
    items: ["Laravel", "PHP", "Node.js", "REST APIs"],
  },
  {
    title: "Tools",
    icon: "tools",
    items: ["GitHub", "Vercel", "MySQL", "Figma"],
  },
] as const;

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Laravel",
  "PHP",
  "Node.js",
  "MySQL",
  "GitHub",
  "Vercel",
  "Figma",
];

export const serviceItems: ServiceItem[] = [
  {
    title: {
      id: "Website Company Profile",
      en: "Company Profile Websites",
    },
    description: {
      id: "Website elegan untuk membangun kredibilitas brand, menampilkan layanan, dan memudahkan calon klien menghubungi bisnis Anda.",
      en: "Elegant websites built to strengthen brand credibility, present services clearly, and help potential clients contact your business faster.",
    },
    bullets: [
      {
        id: "Desain premium dan mobile-first",
        en: "Premium, mobile-first design",
      },
      {
        id: "Halaman produk, profil, dan kontak",
        en: "Product, profile, and contact pages",
      },
    ],
  },
  {
    title: {
      id: "Marketplace & Toko Online",
      en: "Marketplace & Online Stores",
    },
    description: {
      id: "Solusi web untuk katalog produk, penawaran, lead generation, hingga pengalaman jualan online yang lebih modern.",
      en: "Web solutions for product catalogs, lead generation, offers, and modern online selling experiences.",
    },
    bullets: [
      {
        id: "Katalog produk dan CTA yang kuat",
        en: "Strong product catalog and CTA flow",
      },
      {
        id: "Pengalaman belanja yang cepat dan rapi",
        en: "Fast and polished buying experience",
      },
    ],
  },
  {
    title: {
      id: "Custom Web App",
      en: "Custom Web Applications",
    },
    description: {
      id: "Pengembangan aplikasi sesuai kebutuhan bisnis, mulai dari dashboard admin, form penilaian, hingga sistem operasional internal.",
      en: "Tailored application development for business workflows, from admin dashboards and evaluation forms to internal operational systems.",
    },
    bullets: [
      {
        id: "Dashboard, autentikasi, dan database",
        en: "Dashboards, authentication, and databases",
      },
      {
        id: "Struktur scalable dan mudah dikembangkan",
        en: "Scalable architecture built for growth",
      },
    ],
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    year: "2025 - Present",
    title: {
      id: "Freelance Fullstack Developer",
      en: "Freelance Fullstack Developer",
    },
    place: {
      id: "Portfolio pribadi dan proyek klien",
      en: "Personal portfolio and client projects",
    },
    description: {
      id: "Mengerjakan website company profile, landing page, marketplace, dan aplikasi web kustom dengan fokus pada UI premium, performa cepat, dan struktur backend yang rapi.",
      en: "Building company profiles, landing pages, marketplaces, and custom web apps with a focus on premium UI, fast performance, and clean backend structure.",
    },
  },
  {
    year: "May 2025",
    title: {
      id: "Web Developer",
      en: "Web Developer",
    },
    place: {
      id: "PT. Sumber Farma Semarang",
      en: "PT. Sumber Farma Semarang",
    },
    description: {
      id: "Membangun website company profile berbasis Next.js yang cepat, mobile-friendly, dan mendukung kebutuhan informasi produk serta kontak admin.",
      en: "Built a fast and mobile-friendly company profile website with Next.js to support product communication and direct admin contact.",
    },
  },
  {
    year: "Jan 2024 - Jun 2024",
    title: {
      id: "Web Developer Intern",
      en: "Web Developer Intern",
    },
    place: {
      id: "Nusaputera",
      en: "Nusaputera",
    },
    description: {
      id: "Mengembangkan sistem web responsif lengkap dengan login aman, pengelolaan database, pelaporan, analitik, dan pengujian kualitas sebelum peluncuran.",
      en: "Developed responsive web systems with secure login, database management, reporting, analytics, and quality testing before launch.",
    },
  },
  {
    year: "2022 - 2026",
    title: {
      id: "S1 Sistem Informasi",
      en: "Bachelor of Information Systems",
    },
    place: {
      id: "Universitas Katolik Soegijapranata Semarang",
      en: "Soegijapranata Catholic University Semarang",
    },
    description: {
      id: "Lulus dalam 3.5 tahun dengan IPK 3.94 dan predikat Cumlaude, sambil aktif membangun berbagai portfolio web nyata untuk kebutuhan pribadi maupun bisnis.",
      en: "Graduated in 3.5 years with a 3.94 GPA and Cum Laude distinction while actively building real-world web portfolios for personal and business needs.",
    },
  },
];

export const curatedProjects: CuratedProject[] = [
  {
    id: 101,
    name: "PT. Sumber Farma",
    category: {
      id: "Company Profile",
      en: "Company Profile",
    },
    description: {
      id: "Website company profile yang cepat dan mobile-friendly untuk menampilkan profil perusahaan, produk, dan kontak admin dengan pengalaman modern.",
      en: "A fast, mobile-friendly company profile website built to showcase the company, products, and admin contact in a modern experience.",
    },
    tags: ["Next.js", "React", "Tailwind CSS", "Company Profile"],
    url: "https://github.com/StefanoIW/SumberFarma",
    homepage: "https://sumber-farma.vercel.app/",
    source: "legacy",
    featured: true,
  },
  {
    id: 102,
    name: "FanoVaBot",
    category: {
      id: "AI Chatbot",
      en: "AI Chatbot",
    },
    description: {
      id: "Chatbot AI untuk customer service dengan automated response, NLP, dan presentasi interaktif untuk pengalaman percakapan yang lebih hidup.",
      en: "An AI chatbot for customer service with automated responses, NLP, and an interactive presentation layer for a more engaging conversation flow.",
    },
    tags: ["Python", "AI/ML", "NLP", "Chatbot"],
    url: "https://github.com/StefanoIW/FanoVaBot",
    homepage: "https://fano.chatbotsiega.my.id",
    source: "legacy",
    featured: true,
  },
  {
    id: 103,
    name: "Web Buang.in",
    category: {
      id: "Platform Lingkungan",
      en: "Environmental Platform",
    },
    description: {
      id: "Platform web untuk pengelolaan sampah dan monitoring lingkungan dengan fokus pada pelacakan proses dan efisiensi alur data.",
      en: "A web platform for waste management and environmental monitoring with a focus on process tracking and efficient data flow.",
    },
    tags: ["React", "Node.js", "Monitoring", "Platform"],
    url: "https://github.com/GilbertusKristo/web-buang.in",
    homepage: null,
    source: "legacy",
  },
  {
    id: 104,
    name: "EmoteDetection",
    category: {
      id: "AI / Computer Vision",
      en: "AI / Computer Vision",
    },
    description: {
      id: "Sistem deteksi emosi real-time menggunakan computer vision dan machine learning untuk mengenali ekspresi wajah secara akurat.",
      en: "A real-time emotion detection system using computer vision and machine learning to recognize facial expressions accurately.",
    },
    tags: ["Python", "OpenCV", "TensorFlow", "Computer Vision"],
    url: "https://github.com/StefanoIW/EmoteDetection",
    homepage: null,
    source: "legacy",
  },
  {
    id: 105,
    name: "SIPEKA 1.0",
    category: {
      id: "Sistem HR",
      en: "HR System",
    },
    description: {
      id: "Sistem informasi penilaian karyawan untuk evaluasi performa, formulir penilaian, dan dashboard monitoring yang lebih terstruktur.",
      en: "An employee assessment system for performance evaluation, review workflows, and structured monitoring dashboards.",
    },
    tags: ["PHP", "MySQL", "Bootstrap", "HR"],
    url: "https://github.com/StefanoIW/SIPEKA-1.0",
    homepage: null,
    source: "legacy",
  },
  {
    id: 106,
    name: "Komputerisasi Akuntansi",
    category: {
      id: "Sistem Akuntansi",
      en: "Accounting System",
    },
    description: {
      id: "Sistem akuntansi digital untuk automasi pembukuan dan penyajian laporan keuangan yang lebih praktis dan terorganisir.",
      en: "A digital accounting system built to streamline bookkeeping and present financial reports in a more practical way.",
    },
    tags: ["PHP", "MySQL", "JavaScript", "Accounting"],
    url: "https://github.com/StefanoIW/KomputerisasiAkuntansi",
    homepage: null,
    source: "legacy",
  },
  {
    id: 107,
    name: "PT INTI JAYA META",
    category: {
      id: "Company Profile",
      en: "Company Profile",
    },
    description: {
      id: "Website company profile profesional untuk memperkuat citra perusahaan, menyusun presentasi layanan dengan jelas, dan mempermudah prospek bisnis masuk.",
      en: "A professional company profile website designed to strengthen brand presence, structure service presentation clearly, and convert business inquiries more effectively.",
    },
    tags: ["Company Profile", "Branding", "UI/UX", "Business"],
    url: null,
    homepage: null,
    source: "case-study",
    featured: true,
  },
  {
    id: 108,
    name: "Elite PVC Plafon",
    category: {
      id: "Marketplace Website",
      en: "Marketplace Website",
    },
    description: {
      id: "Website marketplace yang menonjolkan katalog produk, nilai brand, dan alur eksplorasi produk agar calon pembeli lebih mudah tertarik dan melakukan kontak.",
      en: "A marketplace-style website focused on product catalog presentation, brand value, and a smoother product discovery flow to increase customer interest and inquiries.",
    },
    tags: ["Marketplace", "Catalog", "Lead Generation", "Brand"],
    url: null,
    homepage: "https://eliteshop.co.id/",
    source: "case-study",
    featured: true,
  },
];
