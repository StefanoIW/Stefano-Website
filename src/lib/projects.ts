import type { PortfolioData } from "@/types/github";
import { curatedProjects, type Locale } from "@/lib/site";

export type ProjectDetail = {
  slug: string;
  id: number;
  name: string;
  category: Record<Locale, string>;
  description: Record<Locale, string>;
  overview: Record<Locale, string>;
  challenge: Record<Locale, string>;
  solution: Record<Locale, string>;
  impact: Record<Locale, string>;
  tags: string[];
  homepage: string | null;
  url: string | null;
  stars: number;
  updatedAt: string;
  source: "curated" | "github";
  featured?: boolean;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const curatedDetails: Record<string, Omit<ProjectDetail, "id" | "name" | "category" | "description" | "tags" | "homepage" | "url" | "source" | "featured" | "stars" | "updatedAt">> = {
  "pt-sumber-farma": {
    slug: "pt-sumber-farma",
    overview: {
      id: "Website company profile untuk PT. Sumber Farma dibangun agar perusahaan tampil lebih kredibel, modern, dan mudah diakses di berbagai perangkat.",
      en: "This company profile website for PT. Sumber Farma was built to make the company look more credible, modern, and accessible across devices.",
    },
    challenge: {
      id: "Tantangannya adalah menyusun informasi perusahaan dan produk ke dalam tampilan yang profesional tanpa terasa kaku, sekaligus menjaga performa tetap cepat.",
      en: "The main challenge was presenting company and product information in a professional way without feeling stiff, while still keeping the site fast.",
    },
    solution: {
      id: "Saya merancang struktur halaman yang jelas, navigasi sederhana, visual yang bersih, serta CTA kontak yang langsung terhubung untuk mempermudah prospek masuk.",
      en: "I designed a clear page structure, simple navigation, clean visuals, and direct contact CTAs to make incoming leads easier to capture.",
    },
    impact: {
      id: "Hasilnya adalah website yang lebih representatif untuk kebutuhan branding dan komunikasi bisnis perusahaan.",
      en: "The result is a more representative website for the company’s branding and business communication needs.",
    },
  },
  fanovabot: {
    slug: "fanovabot",
    overview: {
      id: "FanoVaBot adalah project AI chatbot yang menekankan interaksi otomatis, pemrosesan bahasa, dan pengalaman percakapan yang terasa lebih hidup.",
      en: "FanoVaBot is an AI chatbot project focused on automated interaction, language processing, and a more engaging conversational experience.",
    },
    challenge: {
      id: "Tantangan utamanya adalah membuat chatbot terasa responsif, relevan, dan tidak monoton bagi pengguna.",
      en: "The core challenge was making the chatbot feel responsive, relevant, and not monotonous for users.",
    },
    solution: {
      id: "Saya menggabungkan alur percakapan yang terstruktur dengan lapisan presentasi yang lebih interaktif agar pengalaman pengguna terasa lebih modern.",
      en: "I combined structured conversation flows with a more interactive presentation layer to make the experience feel more modern.",
    },
    impact: {
      id: "Project ini menunjukkan kemampuan saya di area AI-assisted product experience dan integrasi antarmuka yang lebih engaging.",
      en: "This project demonstrates my ability in AI-assisted product experience and more engaging interface integration.",
    },
  },
  "web-buang-in": {
    slug: "web-buang-in",
    overview: {
      id: "Platform ini berfokus pada pengelolaan data lingkungan dan proses monitoring agar alur kerja menjadi lebih terstruktur.",
      en: "This platform focuses on environmental data management and monitoring workflows to make operations more structured.",
    },
    challenge: {
      id: "Masalah utama ada pada kebutuhan alur informasi yang rapi, mudah dibaca, dan tetap efisien untuk pengguna.",
      en: "The main problem was building a clear, readable, and efficient information flow for users.",
    },
    solution: {
      id: "Saya menata struktur tampilan dan data agar pengguna dapat memahami proses monitoring dengan lebih cepat.",
      en: "I organized the UI and data structure so users could understand the monitoring process more quickly.",
    },
    impact: {
      id: "Project ini memperlihatkan kemampuan saya dalam menyusun platform fungsional dengan fokus usability dan kejelasan data.",
      en: "This project shows my ability to build functional platforms with a focus on usability and data clarity.",
    },
  },
  emotedetection: {
    slug: "emotedetection",
    overview: {
      id: "EmoteDetection adalah project computer vision yang mengenali ekspresi wajah secara real-time.",
      en: "EmoteDetection is a computer vision project that recognizes facial expressions in real time.",
    },
    challenge: {
      id: "Tantangan ada pada akurasi pembacaan ekspresi dan integrasi model machine learning ke alur aplikasi.",
      en: "The challenge was balancing expression detection accuracy and integrating machine learning into the application flow.",
    },
    solution: {
      id: "Saya menggunakan pendekatan machine learning dan computer vision untuk membangun sistem yang dapat membaca emosi secara langsung dari wajah pengguna.",
      en: "I used a machine learning and computer vision approach to build a system that reads emotion directly from facial input.",
    },
    impact: {
      id: "Project ini menunjukkan eksplorasi saya pada AI yang lebih teknis dan implementatif.",
      en: "This project reflects my exploration of more technical and implementation-focused AI work.",
    },
  },
  "sipeka-1-0": {
    slug: "sipeka-1-0",
    overview: {
      id: "SIPEKA 1.0 adalah sistem evaluasi karyawan yang membantu proses penilaian performa menjadi lebih rapi dan terdokumentasi.",
      en: "SIPEKA 1.0 is an employee evaluation system that helps structure performance review workflows and documentation.",
    },
    challenge: {
      id: "Kebutuhan utamanya adalah membuat sistem HR yang mudah dipakai dan dapat menampung data penilaian secara konsisten.",
      en: "The main need was building an HR system that is easy to use and can store evaluation data consistently.",
    },
    solution: {
      id: "Saya membangun alur form, pengolahan data, dan tampilan dashboard untuk membantu proses penilaian lebih efisien.",
      en: "I built forms, data handling, and dashboard views to make the evaluation process more efficient.",
    },
    impact: {
      id: "Project ini menegaskan kemampuan saya membangun sistem internal berbasis kebutuhan operasional nyata.",
      en: "This project reinforces my ability to build internal systems around real operational needs.",
    },
  },
  "komputerisasi-akuntansi": {
    slug: "komputerisasi-akuntansi",
    overview: {
      id: "Sistem ini dibuat untuk mendigitalisasi proses akuntansi agar pencatatan dan laporan keuangan lebih praktis.",
      en: "This system was created to digitize accounting processes so bookkeeping and reporting become more practical.",
    },
    challenge: {
      id: "Tantangannya adalah mengubah proses manual menjadi alur digital yang tetap mudah dipahami oleh pengguna.",
      en: "The challenge was turning manual processes into digital workflows that still feel easy for users.",
    },
    solution: {
      id: "Saya mengembangkan struktur data dan antarmuka yang mendukung proses pembukuan dan pelaporan dengan lebih rapi.",
      en: "I developed data structures and interfaces that support bookkeeping and reporting in a cleaner way.",
    },
    impact: {
      id: "Project ini menunjukkan kemampuan saya membangun sistem bisnis dengan orientasi efisiensi proses.",
      en: "This project shows my ability to build business systems around process efficiency.",
    },
  },
  "pt-inti-jaya-meta": {
    slug: "pt-inti-jaya-meta",
    overview: {
      id: "Case study ini menampilkan pendekatan saya dalam membangun website company profile yang lebih meyakinkan untuk kebutuhan B2B.",
      en: "This case study shows how I approach building a more convincing B2B company profile website.",
    },
    challenge: {
      id: "Tantangan utamanya adalah bagaimana membuat perusahaan terlihat lebih terpercaya, modern, dan mudah dipahami calon partner atau klien.",
      en: "The main challenge was making the company look more trustworthy, modern, and easier to understand for potential partners or clients.",
    },
    solution: {
      id: "Saya menekankan susunan konten yang kuat, hirarki visual yang rapi, dan CTA yang jelas untuk mendorong inquiry bisnis.",
      en: "I emphasized stronger content structure, cleaner visual hierarchy, and clear CTAs to drive business inquiries.",
    },
    impact: {
      id: "Pendekatan ini relevan untuk banyak bisnis yang membutuhkan website formal tetapi tetap terasa modern dan conversion-oriented.",
      en: "This approach is highly relevant for businesses that need a formal website that still feels modern and conversion-oriented.",
    },
  },
  "elite-pvc-plafon": {
    slug: "elite-pvc-plafon",
    overview: {
      id: "Elite PVC Plafon saya tampilkan sebagai project marketplace yang menonjolkan katalog produk, visual produk, dan alur eksplorasi yang menjual.",
      en: "I position Elite PVC Plafon as a marketplace-style project that highlights product catalog presentation, product visuals, and a more persuasive browsing flow.",
    },
    challenge: {
      id: "Masalah utamanya adalah bagaimana membuat website produk terasa informatif sekaligus menarik untuk mendorong minat beli atau konsultasi.",
      en: "The main challenge was making the product website feel informative while still driving buying intent or consultation.",
    },
    solution: {
      id: "Saya mengarahkan konsep ke struktur katalog yang kuat, CTA yang lebih jelas, dan tampilan yang membantu pengunjung cepat memahami value produk.",
      en: "I shaped the concept around a stronger catalog structure, clearer CTAs, and a layout that helps visitors understand the product value faster.",
    },
    impact: {
      id: "Project ini menunjukkan kemampuan saya membangun website produk dan marketplace yang lebih siap menghasilkan leads.",
      en: "This project highlights my ability to build product and marketplace websites that are more prepared to generate leads.",
    },
  },
};

export function getCuratedProjectDetails() {
  return curatedProjects.map((project) => {
    const slug = slugify(project.name);
    const details = curatedDetails[slug];

    return {
      id: project.id,
      slug,
      name: project.name,
      category: project.category,
      description: project.description,
      overview: details?.overview ?? project.description,
      challenge:
        details?.challenge ??
        {
          id: "Project ini dibangun untuk menjawab kebutuhan produk atau bisnis yang nyata.",
          en: "This project was built to address a real product or business need.",
        },
      solution:
        details?.solution ??
        {
          id: "Saya menyusun solusi melalui kombinasi desain antarmuka, struktur data, dan implementasi teknis yang relevan.",
          en: "I shaped the solution through a combination of interface design, data structure, and relevant technical implementation.",
        },
      impact:
        details?.impact ??
        {
          id: "Hasil akhirnya menunjukkan kemampuan saya dalam menerjemahkan kebutuhan menjadi produk digital yang lebih siap dipakai.",
          en: "The final result shows my ability to turn requirements into more deployment-ready digital products.",
        },
      tags: project.tags,
      homepage: project.homepage,
      url: project.url,
      stars: 0,
      updatedAt: new Date().toISOString(),
      source: "curated" as const,
      featured: project.featured,
    } satisfies ProjectDetail;
  });
}

export function getAllProjectDetails(portfolioData: PortfolioData): ProjectDetail[] {
  const curated = getCuratedProjectDetails();
  const existing = new Set(curated.map((project) => project.name.toLowerCase()));

  const github = portfolioData.projects
    .filter((project) => !existing.has(project.name.toLowerCase()))
    .map((project) => ({
      id: project.id,
      slug: slugify(project.name),
      name: project.name,
      category: {
        id: "Repository GitHub",
        en: "GitHub Repository",
      },
      description: {
        id: project.description,
        en: project.description,
      },
      overview: {
        id: project.description,
        en: project.description,
      },
      challenge: {
        id: "Repository ini merepresentasikan eksperimen, produk, atau proses build yang terus berkembang.",
        en: "This repository represents an evolving experiment, product, or build process.",
      },
      solution: {
        id: "Saya mengembangkan implementasi dengan fokus pada struktur kode yang rapi dan penggunaan stack yang sesuai kebutuhan.",
        en: "I built the implementation with a focus on clean code structure and stack choices that fit the use case.",
      },
      impact: {
        id: "Repo ini menunjukkan proses belajar, eksplorasi, dan eksekusi teknis saya secara berkelanjutan.",
        en: "This repository reflects my ongoing learning, exploration, and technical execution.",
      },
      tags:
        project.languages.length > 0
          ? project.languages
          : project.language
            ? [project.language]
            : [],
      homepage: project.homepage,
      url: project.url,
      stars: project.stars,
      updatedAt: project.updatedAt,
      source: "github" as const,
      featured: false,
    }));

  return [...curated, ...github];
}

export function getProjectBySlug(portfolioData: PortfolioData, slug: string) {
  return getAllProjectDetails(portfolioData).find((project) => project.slug === slug);
}
