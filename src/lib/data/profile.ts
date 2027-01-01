import type { Locale } from "$lib/stores/lang.svelte";

/**
 * Centralized multilingual portfolio / CV data for Ahmad Rizki Awaluddin (Rizki / Miki).
 */

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  status?: string;
  logo?: string;
  location?: string;
  summary: string;
  highlightLabel?: string;
  highlight?: string;
  tags: string[];
}

export interface ProjectItem {
  name: string;
  subtitle: string;
  type: string;
  description: string;
  tags: string[];
  image?: string;
  repoUrl?: string;
  demoUrl?: string;
  privateLabel?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issuedOn: string;
  image: string;
  extraImages?: string[];
  verifyUrl?: string;
  verifyLabel?: string;
}

export interface PublicationItem {
  title: string;
  originalTitle: string;
  field: string;
  publisher: string;
  description: string;
  tags: string[];
  url: string;
  ctaLabel?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url?: string;
  copyValue?: string;
}

export interface UiStrings {
  nav: {
    about: string;
    experience: string;
    projects: string;
    certs: string;
    contact: string;
  };
  hero: {
    viewProjects: string;
    experience: string;
    github: string;
    contact: string;
  };
  sections: {
    about: string;
    experience: string;
    workExperience: string;
    organizationalExperience: string;
    projects: string;
    publications: string;
    certifications: string;
    professionalCerts: string;
    activityCerts: string;
    contact: string;
  };
  projects: {
    repo: string;
    demo: string;
    readPaper: string;
    privateProject: string;
  };
  certs: {
    preview: string;
    verifyCredly: string;
    closeModal: string;
    showMore: string;
    showLess: string;
  };
  contact: {
    copy: string;
    copied: string;
  };
}

export interface ProfileData {
  fullName: string;
  nickname: string;
  alias: string;
  role: string;
  location: string;
  locationTagline: string;
  greeting: string;
  heroSummary: string;
  githubUrl: string;
  avatar: {
    src: string;
    alt: string;
    caption: string;
  };
  quickFacts: Array<{ key: string; value: string }>;
  aboutParagraphs: string[];
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  organizationalExperiences: ExperienceItem[];
  certifications: CertificationItem[];
  activityCertifications: CertificationItem[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  contacts: SocialLink[];
  ui: UiStrings;
}

const sharedContacts: SocialLink[] = [
  {
    label: "Email",
    handle: "rizkiawaluddin30@gmail.com",
    url: "mailto:rizkiawaluddin30@gmail.com",
    copyValue: "rizkiawaluddin30@gmail.com"
  },
  {
    label: "GitHub",
    handle: "@rizkiawaluddin30-idk",
    url: "https://github.com/rizkiawaluddin30-idk"
  },
  {
    label: "LinkedIn",
    handle: "in/rizkiawaluddin",
    url: "https://www.linkedin.com/in/rizkiawaluddin/"
  },
  {
    label: "Discord",
    handle: "@laufey_666",
    copyValue: "@laufey_666"
  },
  {
    label: "TikTok",
    handle: "@rzki9820",
    url: "https://www.tiktok.com/@rzki9820"
  },
  {
    label: "Instagram",
    handle: "@rzki9820",
    url: "https://www.instagram.com/rzki9820"
  },
  {
    label: "YouTube",
    handle: "@laufey666",
    url: "https://www.youtube.com/@laufey666"
  }
];

const enProfile: ProfileData = {
  fullName: "Ahmad Rizki Awaluddin",
  nickname: "Rizki",
  alias: "Miki",
  role: "Final-Year Student · Aspiring Full-Stack Developer",
  location: "Bintaro, South Tangerang",
  locationTagline: "Jakarta's finest satellite city",
  greeting: "Hi, Miki here.",
  heroSummary:
    "A final-year student focused on building a solid foundation as a Full-Stack Developer, squeezing in some gaming and J-Pop between lines of code.",
  githubUrl: "https://github.com/rizkiawaluddin30-idk",
  avatar: {
    src: "/images/avatar.jpg",
    alt: "Ahmad Rizki Awaluddin (Miki)",
    caption: "Ahmad Rizki Awaluddin (Miki)"
  },
  quickFacts: [
    { key: "name", value: "Ahmad Rizki Awaluddin" },
    { key: "alias", value: "Rizki / Miki" },
    { key: "status", value: "Final-Year Student" },
    { key: "campus", value: "UPN Veteran Jakarta" },
    { key: "major", value: "Information Systems (S1)" },
    { key: "focus", value: "Full-Stack Development" },
    { key: "location", value: "Bintaro, South Tangerang" }
  ],
  aboutParagraphs: [
    "Hey, I'm Ahmad Rizki Awaluddin, usually called Rizki, though you can also call me Miki. The nickname comes from my childhood, when my osananajimi kept mispronouncing \"Rizki\". I'm currently a final-year undergraduate student majoring in Information Systems (S1) at UPN Veteran Jakarta, based in Bintaro, South Tangerang (Jakarta's finest satellite city), with a strong passion for Full-Stack Development.",
    "Outside of coding, I love gaming, especially Genshin Impact (yep, UID 800, an active Day-1 player!). That hobby also got me into running casual gaming livestreams on TikTok, even when the viewer count is a grand total of 0. I'm also a huge J-Pop fan, particularly back number, their songs hit way too close to home and feel like the soundtrack of my life.",
    "That said, I'm still a student trying to survive and break into the professional world, so lately I've been spending far less time on those hobbies and way more time staring at lines of code in VS Code and research documents in Word."
  ],
  skills: [
    {
      category: "core_stack",
      items: [
        "HTML",
        "CSS",
        "TypeScript",
        "PHP",
        "Tailwind CSS",
        "Bootstrap 5",
        "React & Vite",
        "Svelte & SvelteKit",
        "Astro",
        "Vue.js",
        "Express.js",
        "Node.js",
        "Laravel",
        "CodeIgniter",
        "Django",
        "Flask",
        "Ruby",
        "Go Frameworks"
      ]
    },
    {
      category: "data_&_tools",
      items: [
        "Python",
        "Pandas",
        "Tkinter",
        "Rust",
        "WebAssembly",
        "Kotlin",
        "C++",
        "MySQL",
        "Excel",
        "Git & GitHub"
      ]
    }
  ],
  experiences: [
    {
      role: "Finance Division Intern (R&D & Thesis)",
      company: "PT Kasoem Vision Care",
      period: "Dec 2026 - Unknown",
      status: "Coming Soon",
      logo: "/images/logos/kasoem-vision-care.jpg",
      summary:
        "Returning to PT Kasoem, this time specifically at PT Kasoem Vision Care in the Finance division with a clear engineering mission for both R&D and my undergraduate thesis.",
      highlightLabel: "Upcoming System",
      highlight:
        "Building a Web-Based Operational Expense Submission and Approval Monitoring Information System for PT Kasoem Vision Care (Sistem Informasi Pengajuan dan Monitoring Persetujuan Pengeluaran Operasional Berbasis Web).",
      tags: ["Laravel", "Bootstrap 5", "Full-Stack Web", "R&D", "Undergraduate Thesis"]
    },
    {
      role: "CRM Marketing Intern",
      company: "PT Kasoem",
      period: "Aug 2025 - Dec 2025",
      logo: "/images/logos/kasoem-group.jpg",
      summary:
        "Interned in the Marketing division (CRM team) of PT Kasoem back when I was still figuring out my career path. Day-to-day work revolved around crunching hundreds of thousands of customer rows in Excel for marketing needs, definitely not your typical developer role.",
      highlightLabel: "Late-Game Comeback",
      highlight:
        "As a parting gift at the end of my internship, I built a desktop data-processing app using Python, Pandas, and Tkinter to make handling Excel customer data much faster, easier, and more accurate, bringing my inner developer back in the late game.",
      tags: ["Python", "Pandas", "Tkinter", "Excel", "CRM Data"]
    }
  ],
  organizationalExperiences: [
    {
      role: "Head of Education Department",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2026",
      status: "Active",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "Invited back to lead the Education Department after completing my 2025 term. Leading department members alongside the Vice Head while staying hands-on in realizing departmental work programs.",
      highlightLabel: "Flagship Program",
      highlight:
        "Serving as Vice Project Officer for Bekal Penuntut Ilmu, the largest work program under my responsibility in this term.",
      tags: ["Leadership", "Department Management", "Vice Project Officer", "Team Coordination"]
    },
    {
      role: "Education Department Staff",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2025",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "Actively contributed to planning and executing departmental work programs throughout the 2025 management term at the Faculty of Computer Science student organization.",
      highlightLabel: "Program Led",
      highlight:
        "Appointed as Project Officer (Ketua Pelaksana) for Kelas Ilmy (Jul - Aug 2025), overseeing end-to-end execution and team coordination.",
      tags: ["Project Officer", "Event Management", "Teamwork", "Student Organization"]
    }
  ],
  certifications: [
    {
      title: "Gemini Certified Student (University)",
      issuer: "Google for Education",
      issuedOn: "Dec 17, 2026",
      image: "/images/certs/gemini-certified-student-cert.jpg",
      verifyUrl: "https://edu.google.accredible.com/695a4084-e8d8-41ff-9ba8-bf1d65558325#acc.PvVGJrSi",
      verifyLabel: "Verify on Accredible"
    },
    {
      title: "Build an AI Agent",
      issuer: "IBM SkillsBuild",
      issuedOn: "Dec 16, 2026",
      image: "/images/certs/ibm-build-ai-agent-cert.jpg",
      extraImages: ["/images/certs/ibm-intelligent-by-design-cert.jpg"],
      verifyUrl: "https://www.credly.com/go/MpuJiKzg"
    },
    {
      title: "Generative AI Essentials: Using LLMs to Work with Data",
      issuer: "IBM SkillsBuild",
      issuedOn: "Dec 15, 2026",
      image: "/images/certs/ibm-genai-essentials-cert.jpg",
      extraImages: [
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-intro-llm-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/go/q8yw72cz"
    },
    {
      title: "Fundamentals of Node.js",
      issuer: "BISA AI Academy",
      issuedOn: "Dec 12, 2026",
      image: "/images/certs/bisa-ai-nodejs-cert.jpg"
    },
    {
      title: "Web Development Fundamentals",
      issuer: "IBM SkillsBuild",
      issuedOn: "Dec 11, 2026",
      image: "/images/certs/ibm-web-dev-cert.jpg",
      extraImages: [
        "/images/certs/ibm-web-dev-course-1.jpg",
        "/images/certs/ibm-web-dev-course-2.jpg",
        "/images/certs/ibm-web-dev-course-3.jpg",
        "/images/certs/ibm-web-dev-course-4.jpg",
        "/images/certs/ibm-web-dev-course-5.jpg",
        "/images/certs/ibm-web-dev-course-6.jpg",
        "/images/certs/ibm-web-dev-course-7.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/62a58a38-9934-4281-b79d-51ee14a140fc"
    },
    {
      title: "Fundamentals of Laravel Framework",
      issuer: "BISA AI Academy",
      issuedOn: "Dec 11, 2026",
      image: "/images/certs/bisa-ai-laravel-cert.jpg"
    },
    {
      title: "AWS for Games Learning Plan: Game Servers",
      issuer: "AWS Training & Certification",
      issuedOn: "Dec 11, 2026",
      image: "/images/certs/aws-game-servers-plan-cert.jpg",
      extraImages: [
        "/images/certs/aws-for-games-cert.jpg",
        "/images/certs/aws-games-part2-cert.jpg",
        "/images/certs/aws-game-server-hosting-cert.jpg",
        "/images/certs/aws-gamelift-fleetiq-cert.jpg",
        "/images/certs/aws-games-containers-cert.jpg"
      ]
    },
    {
      title: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM SkillsBuild × Hacktiv8",
      issuedOn: "Oct 09, 2025",
      image: "/images/ibm-granite-cert.jpg",
      extraImages: [
        "/images/certs/hacktiv8-ibm-cert.jpg",
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-granite-capstone-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/9e62003e-0d3a-4cc9-a928-b8df32936592"
    }
  ],
  activityCertifications: [
    {
      title: "Curated Documentary Video Team, Lentera Project MKWK 2026",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "Jun 17-18, 2026",
      image: "/images/certs/lentera-mkwk-cert.jpg"
    },
    {
      title: "Education Department Staff (2025/2026 Term)",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "2025/2026",
      image: "/images/certs/ar-risalah-staff-cert.jpg"
    },
    {
      title: "Essay Competition Committee Staff, VetraTech Competition 2025",
      issuer: "BSO Ar-Risalah & Rohis FEB Al-Jihad",
      issuedOn: "Nov 19-29, 2025",
      image: "/images/certs/vetratech-2025-cert.jpg"
    },
    {
      title: "Project Officer (Ketua Pelaksana), Kelas Ilmy",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "Jul 12 - Aug 12, 2025",
      image: "/images/certs/kelas-ilmy-cert.jpg"
    },
    {
      title: "Faculty Guidance & Orientation (MABIM FIK 2023)",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "Sep 2 - 16, 2023",
      image: "/images/certs/mabim-fik-2023-cert.jpg"
    },
    {
      title: "Participant, Workshop Skill Quality Lessons (SQL)",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "Sep 03, 2023",
      image: "/images/certs/workshop-sql-2023-cert.jpg"
    },
    {
      title: "New Student Campus Life Orientation (PKKMB 2023/2024)",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "Aug 12, 2023",
      image: "/images/certs/pkkmb-2023-cert.jpg"
    }
  ],
  projects: [
    {
      name: "Studyplan",
      subtitle: "Student Academic Task Management & Prioritization System",
      type: "Capstone Project · Full-Stack",
      description:
        "A full-stack academic task management web app that automatically calculates priority scores (0-100) based on deadline urgency, workload, difficulty, and academic weight.",
      tags: ["React 19", "Vite", "Tailwind CSS v4", "Express.js", "MySQL"],
      image: "/images/projects/studyplan-web.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/studyplan",
      demoUrl: "https://studyplan.cloud"
    },
    {
      name: "mikinoshibi",
      subtitle: "Personal About Me & CV Website",
      type: "Personal Project · Static Site",
      description:
        "My personal About Me and CV website (yes, the one you're looking at right now!), built with SvelteKit and a dark terminal-minimalist aesthetic.",
      tags: ["SvelteKit", "Svelte 5", "TypeScript", "Vite", "Vercel"],
      image: "/images/projects/mikinoshibi.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/shibi",
      demoUrl: "https://amiki.my.id"
    },
    {
      name: "Studyplan App",
      subtitle: "Native App Version of Studyplan",
      type: "Personal Project · Tauri v2",
      description:
        "A lightweight native app evolution of Studyplan built with Tauri v2, React 19, Tailwind CSS v4, and Dexie (IndexedDB) for offline-first academic task tracking with native notifications.",
      tags: ["Tauri v2", "Rust", "React 19", "Tailwind CSS v4", "Dexie"],
      image: "/images/projects/studyplan-app.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Studyplan-App"
    },
    {
      name: "myu",
      subtitle: "Local-First Music Player & YouTube Music Streamer",
      type: "Personal Project · Tauri v2",
      description:
        "A cross-platform (Windows & Android) local-first music player with native WASAPI playback, SQLite library indexing, and YouTube Music library streaming, built with Rust, Tauri v2, and Svelte 5.",
      tags: ["Tauri v2", "Rust", "Svelte 5", "Tailwind CSS v4", "SQLite"],
      image: "/images/projects/myu.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Myu"
    },
    {
      name: "Mikihub",
      subtitle: "Custom Link-in-Bio Hub",
      type: "Personal Project · Astro",
      description:
        "A custom Linktree-style link-in-bio page built with Astro for full design freedom and zero paywalls, giving me complete control over layout, styling, and links.",
      tags: ["Astro", "TypeScript", "CSS", "Static Site"],
      image: "/images/projects/mikihub.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Mikihub",
      demoUrl: "https://mikihub.my.id"
    },
    {
      name: "Haloo",
      subtitle: "Personal Self-Hosted Local AI Companion",
      type: "Personal Project · Self-Hosted AI",
      description:
        "Born out of frustration with ad-heavy and overpriced AI roleplay chat apps. Runs as a clean Android app (SvelteKit + Capacitor) streaming over LAN from a Rust host and local llama.cpp model on PC, complete with custom characters, SQLite FTS5 long-term memory, and a relationship engine.",
      tags: ["Rust", "SvelteKit", "Capacitor", "llama.cpp", "SQLite"],
      image: "/images/projects/haloo.jpg",
      privateLabel: "Private Project · Self-Hosted"
    }
  ],
  publications: [
    {
      title: "Decision Support System for Software Engineer Recruitment Using the Profile Matching Method at PT. XYZ",
      originalTitle: "Sistem Pendukung Keputusan Penerimaan Karyawan Baru Software Engineer Menggunakan Metode Profile Matching Pada PT. XYZ",
      field: "Decision Support Systems",
      publisher: "JUSTIKPEN Vol. 6 No. 1 (2026) · Garuda",
      description:
        "A Decision Support System research publication applying the Profile Matching method to evaluate and rank Software Engineer candidates objectively based on competency gaps.",
      tags: ["Decision Support System", "Profile Matching", "Research"],
      url: "https://garuda.kemdiktisaintek.go.id/documents/detail/6381657",
      ctaLabel: "Read on Garuda"
    },
    {
      title: "User Interface Design on Job Quest Application",
      originalTitle: "Perancangan Desain Antarmuka Pada Aplikasi Job Quest",
      field: "Human-Computer Interaction",
      publisher: "ResearchGate",
      description:
        "A Human-Computer Interaction research publication focused on designing an intuitive, user-centered interface for the Job Quest application.",
      tags: ["HCI", "UI/UX Design", "Research"],
      url: "https://www.researchgate.net/publication/386853598_Perancangan_Desain_Antarmuka_Pada_Aplikasi_Job_Quest_User_Interface_Design_On_Job_Quest_Application"
    }
  ],
  contacts: sharedContacts,
  ui: {
    nav: {
      about: "0x00 About",
      experience: "0x01 Experience",
      projects: "0x02 Projects",
      certs: "0x03 Certs",
      contact: "0x04 Contact"
    },
    hero: {
      viewProjects: "View Projects",
      experience: "Experience",
      github: "GitHub",
      contact: "Contact"
    },
    sections: {
      about: "About Me",
      experience: "Experience",
      workExperience: "// work experience",
      organizationalExperience: "// organizational experience",
      projects: "Selected Projects",
      publications: "// publications",
      certifications: "Certifications",
      professionalCerts: "// skills & technical",
      activityCerts: "// leadership & campus activities",
      contact: "Contact & Socials"
    },
    projects: {
      repo: "GitHub Repo",
      demo: "Live Demo",
      readPaper: "Read on ResearchGate",
      privateProject: "Private Project"
    },
    certs: {
      preview: "Preview",
      verifyCredly: "Verify on Credly",
      closeModal: "Close [ESC]",
      showMore: "Show more",
      showLess: "Show less"
    },
    contact: {
      copy: "Copy",
      copied: "Copied!"
    }
  }
};

const idProfile: ProfileData = {
  ...enProfile,
  role: "Mahasiswa Semester Akhir · Calon Full-Stack Developer",
  location: "Bintaro, Tangerang Selatan",
  locationTagline: "Kota satelit Jakarta terbaik",
  greeting: "Halo, Miki di sini.",
  heroSummary:
    "Mahasiswa semester akhir yang lagi fokus bangun fondasi sebagai Full-Stack Developer, sambil sesekali main game dan dengerin J-Pop di sela-sela ngoding.",
  avatar: {
    src: "/images/avatar.jpg",
    alt: "Ahmad Rizki Awaluddin (Miki)",
    caption: "Ahmad Rizki Awaluddin (Miki)"
  },
  quickFacts: [
    { key: "name", value: "Ahmad Rizki Awaluddin" },
    { key: "alias", value: "Rizki / Miki" },
    { key: "status", value: "Mahasiswa Semester Akhir" },
    { key: "campus", value: "UPN Veteran Jakarta" },
    { key: "major", value: "S1 Sistem Informasi" },
    { key: "focus", value: "Full-Stack Development" },
    { key: "location", value: "Bintaro, Tangerang Selatan" }
  ],
  aboutParagraphs: [
    "Kenalin, saya Ahmad Rizki Awaluddin, biasa dipanggil Rizki, tapi kamu juga bisa panggil saya Miki. Nama Miki itu diambil dari masa kecil saya karena osananajimi saya dulu salah pronounce nama \"Rizki\". Sekarang saya mahasiswa semester akhir S1 Sistem Informasi di UPN Veteran Jakarta, berdomisili di Bintaro, Tangerang Selatan (kota satelit Jakarta terbaik), dengan passion besar di dunia Full-Stack Development.",
    "Di luar ngoding, saya suka banget main game, terutama Genshin Impact (UID saya 800 loh, pemain aktif sejak Day 1 sampai sekarang!). Dari hobi main game itu, saya juga sempat mulai gaming live stream sederhana di TikTok, walau yang nonton kadang masih telur alias 0. Saya juga penikmat berat musik J-Pop, khususnya lagu-lagu back number karena rasanya selalu relate dan menggambarkan my kisah hidup saya.",
    "Tapi yah, di balik semua itu, saya tetap mahasiswa yang lagi berusaha survive dan masuk ke dunia profesional. Jadi akhir-akhir ini, waktu buat hobi tadi jauh lebih sedikit dibanding memandangi baris kode di VS Code dan dokumen penelitian di Word."
  ],
  skills: enProfile.skills,
  experiences: [
    {
      role: "Magang Divisi Finance (R&D & Skripsi)",
      company: "PT Kasoem Vision Care",
      period: "Des 2026 - Unknown",
      status: "Segera",
      logo: "/images/logos/kasoem-vision-care.jpg",
      summary:
        "Kembali magang di PT Kasoem, kali ini khusus di PT Kasoem Vision Care pada divisi Finance dengan misi yang jelas untuk penelitian R&D sekaligus penyusunan skripsi.",
      highlightLabel: "Sistem yang Dibangun",
      highlight:
        "Membangun Sistem Informasi Pengajuan dan Monitoring Persetujuan Pengeluaran Operasional Berbasis Web pada PT Kasoem Vision Care.",
      tags: ["Laravel", "Bootstrap 5", "Full-Stack Web", "R&D", "Skripsi"]
    },
    {
      role: "Magang CRM Marketing",
      company: "PT Kasoem",
      period: "Agu 2025 - Des 2025",
      logo: "/images/logos/kasoem-group.jpg",
      summary:
        "Magang di divisi Marketing bagian CRM di PT Kasoem waktu masih mencari arah karir. Kerjaan sehari-hari berkutat mengolah ratusan ribu baris data pelanggan di Excel untuk kebutuhan marketing, jauh dari kerjaan developer pada umumnya.",
      highlightLabel: "Comeback di Akhir Magang",
      highlight:
        "Sebagai hadiah perpisahan di akhir magang, saya bikin aplikasi desktop pengolahan data pakai Python, Pandas, dan Tkinter supaya olah data Excel jadi jauh lebih cepat, gampang, dan akurat.",
      tags: ["Python", "Pandas", "Tkinter", "Excel", "CRM Data"]
    }
  ],
  organizationalExperiences: [
    {
      role: "Kepala Departemen Edukasi",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2026",
      status: "Aktif",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "Diundang kembali untuk memimpin Departemen Edukasi setelah menyelesaikan periode 2025. Memimpin anggota departemen bersama wakil ketua sekaligus tetap turun langsung membantu realisasi program kerja.",
      highlightLabel: "Proker Utama",
      highlight:
        "Menjabat sebagai Wakil Ketua Pelaksana (Vice Project Officer) untuk Bekal Penuntut Ilmu, program kerja terbesar yang saya tanggung jawabi pada periode ini.",
      tags: ["Leadership", "Manajemen Departemen", "Wakil Ketua Pelaksana", "Koordinasi Tim"]
    },
    {
      role: "Staf Departemen Edukasi",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2025",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "Aktif berkontribusi merancang dan merealisasikan berbagai program kerja Departemen Edukasi selama satu periode kepengurusan 2025 di organisasi mahasiswa Fakultas Ilmu Komputer.",
      highlightLabel: "Proker yang Dipimpin",
      highlight:
        "Dipercaya menjadi Ketua Pelaksana (Project Officer) untuk Kelas Ilmy (Jul - Agu 2025), mengoordinasikan tim dan jalannya acara dari awal hingga akhir.",
      tags: ["Ketua Pelaksana", "Manajemen Acara", "Kerja Tim", "Organisasi Kampus"]
    }
  ],
  certifications: [
    {
      title: "Gemini Certified Student (University)",
      issuer: "Google for Education",
      issuedOn: "17 Des 2026",
      image: "/images/certs/gemini-certified-student-cert.jpg",
      verifyUrl: "https://edu.google.accredible.com/695a4084-e8d8-41ff-9ba8-bf1d65558325#acc.PvVGJrSi",
      verifyLabel: "Verifikasi di Accredible"
    },
    {
      title: "Build an AI Agent",
      issuer: "IBM SkillsBuild",
      issuedOn: "16 Des 2026",
      image: "/images/certs/ibm-build-ai-agent-cert.jpg",
      extraImages: ["/images/certs/ibm-intelligent-by-design-cert.jpg"],
      verifyUrl: "https://www.credly.com/go/MpuJiKzg"
    },
    {
      title: "Generative AI Essentials: Using LLMs to Work with Data",
      issuer: "IBM SkillsBuild",
      issuedOn: "15 Des 2026",
      image: "/images/certs/ibm-genai-essentials-cert.jpg",
      extraImages: [
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-intro-llm-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/go/q8yw72cz"
    },
    {
      title: "Dasar-Dasar Node.js",
      issuer: "BISA AI Academy",
      issuedOn: "12 Des 2026",
      image: "/images/certs/bisa-ai-nodejs-cert.jpg"
    },
    {
      title: "Web Development Fundamentals",
      issuer: "IBM SkillsBuild",
      issuedOn: "11 Des 2026",
      image: "/images/certs/ibm-web-dev-cert.jpg",
      extraImages: [
        "/images/certs/ibm-web-dev-course-1.jpg",
        "/images/certs/ibm-web-dev-course-2.jpg",
        "/images/certs/ibm-web-dev-course-3.jpg",
        "/images/certs/ibm-web-dev-course-4.jpg",
        "/images/certs/ibm-web-dev-course-5.jpg",
        "/images/certs/ibm-web-dev-course-6.jpg",
        "/images/certs/ibm-web-dev-course-7.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/62a58a38-9934-4281-b79d-51ee14a140fc"
    },
    {
      title: "Dasar-Dasar Framework Laravel",
      issuer: "BISA AI Academy",
      issuedOn: "11 Des 2026",
      image: "/images/certs/bisa-ai-laravel-cert.jpg"
    },
    {
      title: "AWS for Games Learning Plan: Game Servers",
      issuer: "AWS Training & Certification",
      issuedOn: "11 Des 2026",
      image: "/images/certs/aws-game-servers-plan-cert.jpg",
      extraImages: [
        "/images/certs/aws-for-games-cert.jpg",
        "/images/certs/aws-games-part2-cert.jpg",
        "/images/certs/aws-game-server-hosting-cert.jpg",
        "/images/certs/aws-gamelift-fleetiq-cert.jpg",
        "/images/certs/aws-games-containers-cert.jpg"
      ]
    },
    {
      title: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM SkillsBuild × Hacktiv8",
      issuedOn: "09 Okt 2025",
      image: "/images/ibm-granite-cert.jpg",
      extraImages: [
        "/images/certs/hacktiv8-ibm-cert.jpg",
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-granite-capstone-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/9e62003e-0d3a-4cc9-a928-b8df32936592"
    }
  ],
  activityCertifications: [
    {
      title: "Tim Video Dokumenter Lolos Kurasi, Pameran Lentera Project MKWK 2026",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "17-18 Jun 2026",
      image: "/images/certs/lentera-mkwk-cert.jpg"
    },
    {
      title: "Staf Departemen Edukasi (Periode 2025/2026)",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "2025/2026",
      image: "/images/certs/ar-risalah-staff-cert.jpg"
    },
    {
      title: "Staff Lomba Esai, VetraTech Competition 2025",
      issuer: "BSO Ar-Risalah & Rohis FEB Al-Jihad",
      issuedOn: "19-29 Nov 2025",
      image: "/images/certs/vetratech-2025-cert.jpg"
    },
    {
      title: "Ketua Pelaksana, Kelas Ilmy",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "12 Jul - 12 Agu 2025",
      image: "/images/certs/kelas-ilmy-cert.jpg"
    },
    {
      title: "Masa Bimbingan (MABIM) Fakultas Ilmu Komputer 2023",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "2 - 16 Sep 2023",
      image: "/images/certs/mabim-fik-2023-cert.jpg"
    },
    {
      title: "Peserta, Workshop Skill Quality Lessons (SQL)",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "03 Sep 2023",
      image: "/images/certs/workshop-sql-2023-cert.jpg"
    },
    {
      title: "Peserta PKKMB TA 2023/2024",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "12 Agu 2023",
      image: "/images/certs/pkkmb-2023-cert.jpg"
    }
  ],
  projects: [
    {
      name: "Studyplan",
      subtitle: "Sistem Manajemen & Prioritas Tugas Akademik Mahasiswa",
      type: "Proyek Capstone · Full-Stack",
      description:
        "Aplikasi web manajemen tugas akademik yang menghitung skor prioritas otomatis (0-100) berdasarkan urgensi deadline, beban kerja, tingkat kesulitan, dan bobot akademik.",
      tags: ["React 19", "Vite", "Tailwind CSS v4", "Express.js", "MySQL"],
      image: "/images/projects/studyplan-web.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/studyplan",
      demoUrl: "https://studyplan.cloud"
    },
    {
      name: "mikinoshibi",
      subtitle: "Website Pribadi About Me & CV",
      type: "Proyek Pribadi · Static Site",
      description:
        "Website pribadi About Me dan CV saya (iya, yang lagi kamu lihat sekarang ini!), dibuat pakai SvelteKit dengan gaya dark terminal minimalis.",
      tags: ["SvelteKit", "Svelte 5", "TypeScript", "Vite", "Vercel"],
      image: "/images/projects/mikinoshibi.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/shibi",
      demoUrl: "https://amiki.my.id"
    },
    {
      name: "Studyplan App",
      subtitle: "Versi Aplikasi Native dari Studyplan",
      type: "Proyek Pribadi · Tauri v2",
      description:
        "Pengembangan Studyplan versi aplikasi native yang ringan menggunakan Tauri v2, React 19, Tailwind CSS v4, dan Dexie (IndexedDB) untuk manajemen tugas akademik offline-first lengkap dengan notifikasi native.",
      tags: ["Tauri v2", "Rust", "React 19", "Tailwind CSS v4", "Dexie"],
      image: "/images/projects/studyplan-app.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Studyplan-App"
    },
    {
      name: "myu",
      subtitle: "Pemutar Musik Local-First & Streaming YouTube Music",
      type: "Proyek Pribadi · Tauri v2",
      description:
        "Aplikasi pemutar musik lintas platform (Windows & Android) berbasis local-first dengan dukungan audio WASAPI, indeks pustaka SQLite, dan streaming langsung dari library YouTube Music, dibangun dengan Rust, Tauri v2, dan Svelte 5.",
      tags: ["Tauri v2", "Rust", "Svelte 5", "Tailwind CSS v4", "SQLite"],
      image: "/images/projects/myu.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Myu"
    },
    {
      name: "Mikihub",
      subtitle: "Halaman Link-in-Bio Kustom",
      type: "Proyek Pribadi · Astro",
      description:
        "Halaman link-in-bio ala Linktree yang dibuat sendiri pakai Astro agar bebas kustomisasi tampilan, layout, dan tautan tanpa batasan atau fitur berbayar.",
      tags: ["Astro", "TypeScript", "CSS", "Static Site"],
      image: "/images/projects/mikihub.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Mikihub",
      demoUrl: "https://mikihub.my.id"
    },
    {
      name: "Haloo",
      subtitle: "Aplikasi Chat AI Companion Lokal & Self-Hosted",
      type: "Proyek Pribadi · Self-Hosted AI",
      description:
        "Berawal dari kesal dengan aplikasi chat AI roleplay yang penuh iklan dan biaya langganan tak wajar. Aplikasi chat berjalan di Android (SvelteKit + Capacitor) sambil terhubung via LAN ke backend Rust dan model llama.cpp lokal di PC, lengkap dengan karakter kustom, memori jangka panjang SQLite FTS5, dan relationship engine.",
      tags: ["Rust", "SvelteKit", "Capacitor", "llama.cpp", "SQLite"],
      image: "/images/projects/haloo.jpg",
      privateLabel: "Proyek Pribadi · Self-Hosted"
    }
  ],
  publications: [
    {
      title: "Sistem Pendukung Keputusan Penerimaan Karyawan Baru Software Engineer Menggunakan Metode Profile Matching Pada PT. XYZ",
      originalTitle: "Decision Support System for Software Engineer Recruitment Using the Profile Matching Method at PT. XYZ",
      field: "Sistem Pendukung Keputusan",
      publisher: "JUSTIKPEN Vol. 6 No. 1 (2026) · Garuda",
      description:
        "Publikasi penelitian Sistem Pendukung Keputusan yang menerapkan metode Profile Matching untuk menilai dan memeringkat kandidat Software Engineer secara objektif berdasarkan gap kompetensi.",
      tags: ["Sistem Pendukung Keputusan", "Profile Matching", "Riset"],
      url: "https://garuda.kemdiktisaintek.go.id/documents/detail/6381657",
      ctaLabel: "Baca di Garuda"
    },
    {
      title: "Perancangan Desain Antarmuka Pada Aplikasi Job Quest",
      originalTitle: "User Interface Design on Job Quest Application",
      field: "Human-Computer Interaction",
      publisher: "ResearchGate",
      description:
        "Publikasi penelitian Human-Computer Interaction yang berfokus pada perancangan antarmuka yang intuitif dan ramah pengguna untuk aplikasi Job Quest.",
      tags: ["HCI", "UI/UX Design", "Riset"],
      url: "https://www.researchgate.net/publication/386853598_Perancangan_Desain_Antarmuka_Pada_Aplikasi_Job_Quest_User_Interface_Design_On_Job_Quest_Application"
    }
  ],
  ui: {
    nav: {
      about: "0x00 Tentang",
      experience: "0x01 Pengalaman",
      projects: "0x02 Proyek",
      certs: "0x03 Sertifikat",
      contact: "0x04 Kontak"
    },
    hero: {
      viewProjects: "Lihat Proyek",
      experience: "Pengalaman",
      github: "GitHub",
      contact: "Kontak"
    },
    sections: {
      about: "Tentang Saya",
      experience: "Pengalaman",
      workExperience: "// pengalaman kerja",
      organizationalExperience: "// pengalaman organisasi",
      projects: "Proyek Pilihan",
      publications: "// publikasi",
      certifications: "Sertifikasi",
      professionalCerts: "// skill & teknis",
      activityCerts: "// organisasi & kegiatan kampus",
      contact: "Kontak & Sosmed"
    },
    projects: {
      repo: "Repo GitHub",
      demo: "Demo Live",
      readPaper: "Baca di ResearchGate",
      privateProject: "Proyek Pribadi"
    },
    certs: {
      preview: "Pratinjau",
      verifyCredly: "Verifikasi di Credly",
      closeModal: "Tutup [ESC]",
      showMore: "Lihat lainnya",
      showLess: "Tutup"
    },
    contact: {
      copy: "Salin",
      copied: "Tersalin!"
    }
  }
};

const jaProfile: ProfileData = {
  ...enProfile,
  role: "大学最終学年 · フルスタック志望",
  location: "ビンタロ（南タンゲラン）",
  locationTagline: "ジャカルタ近郊の街",
  greeting: "こんにちは、ミキです。",
  heroSummary:
    "フルスタックエンジニアを目指して勉強中の大学最終学年です。コードを書く合間にゲームやJ-POPを楽しんでいます。",
  avatar: {
    src: "/images/avatar.jpg",
    alt: "Ahmad Rizki Awaluddin (Miki)",
    caption: "Ahmad Rizki Awaluddin (Miki)"
  },
  quickFacts: [
    { key: "name", value: "Ahmad Rizki Awaluddin" },
    { key: "alias", value: "Rizki / Miki (ミキ)" },
    { key: "status", value: "大学最終学年" },
    { key: "campus", value: "UPN Veteran Jakarta" },
    { key: "major", value: "情報システム学科 (S1)" },
    { key: "focus", value: "フルスタック開発" },
    { key: "location", value: "ビンタロ、南タンゲラン" }
  ],
  aboutParagraphs: [
    "はじめまして、Ahmad Rizki Awaluddin（リズキ）です。気軽に「ミキ」と呼んでください。小さい頃、幼馴染（osananajimi）が「リズキ」をうまく発音できなかったのが由来なんです。今はUPN Veteran Jakartaの情報システム学科（S1）に在籍する大学最終学年で、ジャカルタ近郊のビンタロ（南タンゲラン）を拠点にフルスタック開発に夢中です。",
    "コーディング以外の時間はゲームが大好きで、特に原神（Genshin Impact）はUID 800番台でリリース初日からずっと遊んでいます。その流れでTikTokのゲーム配信もゆるく始めました（視聴者が0人の日もありますが、気にせず楽しんでいます）。J-POPも大好きで、特にback numberの曲は自分の人生みたいでよく聴いています。",
    "とはいえ今はプロの世界に向けて頑張る時期なので、最近は趣味の時間よりVS Codeのコードや研究論文のWord画面を見つめている時間の方がずっと長くなっています。"
  ],
  skills: enProfile.skills,
  experiences: [
    {
      role: "ファイナンス部門インターン（R&D・卒業論文）",
      company: "PT Kasoem Vision Care",
      period: "2026年12月 - 未定",
      status: "近日予定",
      logo: "/images/logos/kasoem-vision-care.jpg",
      summary:
        "再びPT Kasoemでインターンに参加します。今回はPT Kasoem Vision Careのファイナンス部門で、R&Dと卒業論文の両方を兼ねた明確な開発ミッションに取り組む予定です。",
      highlightLabel: "開発予定システム",
      highlight:
        "PT Kasoem Vision Care向けの「Webベース経費申請・承認モニタリング情報システム」を構築予定です。",
      tags: ["Laravel", "Bootstrap 5", "Full-Stack Web", "R&D", "卒業論文"]
    },
    {
      role: "CRMマーケティング・インターン",
      company: "PT Kasoem",
      period: "2025年8月 - 2025年12月",
      logo: "/images/logos/kasoem-group.jpg",
      summary:
        "まだキャリアの方向性を探っていた時期に、PT KasoemのCRMマーケティング部門でインターンをしました。日々の業務はExcelで数十万行の顧客データを処理することで、いわゆる開発者の仕事とは少し違う環境でした。",
      highlightLabel: "終盤のカムバック",
      highlight:
        "インターン最終盤のお別れギフトとして、Python・Pandas・TkinterでExcelデータ処理用のデスクトップアプリを開発し、チーム作業をより速く正確にしました。",
      tags: ["Python", "Pandas", "Tkinter", "Excel", "CRM Data"]
    }
  ],
  organizationalExperiences: [
    {
      role: "教育部門 部門長",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2026",
      status: "活動中",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "2025年度の活動を経て、次期教育部門の部門長として再び招かれました。副部門長とともにメンバーを率いながら、部門プログラムの実現にも現場で携わっています。",
      highlightLabel: "主要プログラム",
      highlight:
        "今期最大のプログラムである「Bekal Penuntut Ilmu」にて、副実行委員長（Vice Project Officer）を担当しています。",
      tags: ["リーダーシップ", "部門運営", "副実行委員長", "チーム統括"]
    },
    {
      role: "教育部門 スタッフ",
      company: "BSO Ar-Risalah FIK UPN Veteran Jakarta",
      period: "2025",
      logo: "/images/logos/ar-risalah.png",
      summary:
        "情報科学部の学生団体にて、2025年度の教育部門プログラムの企画・運営に積極的に携わりました。",
      highlightLabel: "担当プログラム",
      highlight:
        "「Kelas Ilmy」（2025年7月〜8月）の実行委員長（Project Officer）を務め、企画から運営・チーム連携までを一貫して担当しました。",
      tags: ["実行委員長", "イベント運営", "チームワーク", "学生団体"]
    }
  ],
  certifications: [
    {
      title: "Gemini Certified Student (University)",
      issuer: "Google for Education",
      issuedOn: "2026年12月17日",
      image: "/images/certs/gemini-certified-student-cert.jpg",
      verifyUrl: "https://edu.google.accredible.com/695a4084-e8d8-41ff-9ba8-bf1d65558325#acc.PvVGJrSi",
      verifyLabel: "Accredibleで確認"
    },
    {
      title: "Build an AI Agent",
      issuer: "IBM SkillsBuild",
      issuedOn: "2026年12月16日",
      image: "/images/certs/ibm-build-ai-agent-cert.jpg",
      extraImages: ["/images/certs/ibm-intelligent-by-design-cert.jpg"],
      verifyUrl: "https://www.credly.com/go/MpuJiKzg"
    },
    {
      title: "Generative AI Essentials: Using LLMs to Work with Data",
      issuer: "IBM SkillsBuild",
      issuedOn: "2026年12月15日",
      image: "/images/certs/ibm-genai-essentials-cert.jpg",
      extraImages: [
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-intro-llm-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/go/q8yw72cz"
    },
    {
      title: "Node.jsの基礎",
      issuer: "BISA AI Academy",
      issuedOn: "2026年12月12日",
      image: "/images/certs/bisa-ai-nodejs-cert.jpg"
    },
    {
      title: "Web Development Fundamentals",
      issuer: "IBM SkillsBuild",
      issuedOn: "2026年12月11日",
      image: "/images/certs/ibm-web-dev-cert.jpg",
      extraImages: [
        "/images/certs/ibm-web-dev-course-1.jpg",
        "/images/certs/ibm-web-dev-course-2.jpg",
        "/images/certs/ibm-web-dev-course-3.jpg",
        "/images/certs/ibm-web-dev-course-4.jpg",
        "/images/certs/ibm-web-dev-course-5.jpg",
        "/images/certs/ibm-web-dev-course-6.jpg",
        "/images/certs/ibm-web-dev-course-7.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/62a58a38-9934-4281-b79d-51ee14a140fc"
    },
    {
      title: "Laravelフレームワークの基礎",
      issuer: "BISA AI Academy",
      issuedOn: "2026年12月11日",
      image: "/images/certs/bisa-ai-laravel-cert.jpg"
    },
    {
      title: "AWS for Games Learning Plan: Game Servers",
      issuer: "AWS Training & Certification",
      issuedOn: "2026年12月11日",
      image: "/images/certs/aws-game-servers-plan-cert.jpg",
      extraImages: [
        "/images/certs/aws-for-games-cert.jpg",
        "/images/certs/aws-games-part2-cert.jpg",
        "/images/certs/aws-game-server-hosting-cert.jpg",
        "/images/certs/aws-gamelift-fleetiq-cert.jpg",
        "/images/certs/aws-games-containers-cert.jpg"
      ]
    },
    {
      title: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM SkillsBuild × Hacktiv8",
      issuedOn: "2025年10月9日",
      image: "/images/ibm-granite-cert.jpg",
      extraImages: [
        "/images/certs/hacktiv8-ibm-cert.jpg",
        "/images/certs/ibm-granite-classifying-cert.jpg",
        "/images/certs/ibm-granite-summarizing-cert.jpg",
        "/images/certs/ibm-granite-capstone-cert.jpg"
      ],
      verifyUrl: "https://www.credly.com/badges/9e62003e-0d3a-4cc9-a928-b8df32936592"
    }
  ],
  activityCertifications: [
    {
      title: "Lentera Project MKWK 2026 選抜ドキュメンタリー映像チーム",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "2026年6月17日-18日",
      image: "/images/certs/lentera-mkwk-cert.jpg"
    },
    {
      title: "教育部門スタッフ（2025/2026年度）",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "2025/2026",
      image: "/images/certs/ar-risalah-staff-cert.jpg"
    },
    {
      title: "VetraTech Competition 2025 エッセイ部門運営スタッフ",
      issuer: "BSO Ar-Risalah & Rohis FEB Al-Jihad",
      issuedOn: "2025年11月19日-29日",
      image: "/images/certs/vetratech-2025-cert.jpg"
    },
    {
      title: "Kelas Ilmy 実行委員長（Project Officer）",
      issuer: "BSO Ar-Risalah FIK UPNVJ",
      issuedOn: "2025年7月12日 - 8月12日",
      image: "/images/certs/kelas-ilmy-cert.jpg"
    },
    {
      title: "情報科学部 新入生指導プログラム（MABIM FIK 2023）",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "2023年9月2日 - 16日",
      image: "/images/certs/mabim-fik-2023-cert.jpg"
    },
    {
      title: "Workshop Skill Quality Lessons (SQL) 参加者",
      issuer: "BEM FIK UPN Veteran Jakarta",
      issuedOn: "2023年9月3日",
      image: "/images/certs/workshop-sql-2023-cert.jpg"
    },
    {
      title: "新入生大学生活オリエンテーション（PKKMB 2023/2024）",
      issuer: "UPN Veteran Jakarta",
      issuedOn: "2023年8月12日",
      image: "/images/certs/pkkmb-2023-cert.jpg"
    }
  ],
  projects: [
    {
      name: "Studyplan",
      subtitle: "学生向け学術タスク管理・優先度算出システム",
      type: "キャップストーン · Full-Stack",
      description:
        "締切の緊急度、作業量、難易度、単位の重要度から優先度スコア（0〜100）を自動計算するフルスタックのタスク管理Webアプリです。",
      tags: ["React 19", "Vite", "Tailwind CSS v4", "Express.js", "MySQL"],
      image: "/images/projects/studyplan-web.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/studyplan",
      demoUrl: "https://studyplan.cloud"
    },
    {
      name: "mikinoshibi",
      subtitle: "個人ポートフォリオ & CVサイト",
      type: "個人制作 · Static Site",
      description:
        "今ご覧いただいているこのポートフォリオ＆CVサイトです。SvelteKitとダークターミナル風のミニマルデザインで作りました。",
      tags: ["SvelteKit", "Svelte 5", "TypeScript", "Vite", "Vercel"],
      image: "/images/projects/mikinoshibi.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/shibi",
      demoUrl: "https://amiki.my.id"
    },
    {
      name: "Studyplan App",
      subtitle: "Studyplanのネイティブアプリ版",
      type: "個人制作 · Tauri v2",
      description:
        "Tauri v2・React 19・Tailwind CSS v4・Dexie（IndexedDB）で開発したStudyplanの軽量ネイティブアプリ版。オフライン対応とネイティブ通知で学術タスクを管理できます。",
      tags: ["Tauri v2", "Rust", "React 19", "Tailwind CSS v4", "Dexie"],
      image: "/images/projects/studyplan-app.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Studyplan-App"
    },
    {
      name: "myu",
      subtitle: "ローカルファースト音楽プレイヤー & YouTube Music連携",
      type: "個人制作 · Tauri v2",
      description:
        "Windows・Android対応のローカルファースト音楽プレイヤー。WASAPIオーディオやSQLiteライブラリ管理に加え、YouTube Musicのストリーミング再生にも対応。Rust・Tauri v2・Svelte 5で構築しています。",
      tags: ["Tauri v2", "Rust", "Svelte 5", "Tailwind CSS v4", "SQLite"],
      image: "/images/projects/myu.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Myu"
    },
    {
      name: "Mikihub",
      subtitle: "カスタムリンク集（Link-in-Bio）",
      type: "個人制作 · Astro",
      description:
        "Linktreeの制限や有料プランに縛られず、デザインやレイアウトを自由にカスタマイズするためにAstroで自作したLink-in-Bioページです。",
      tags: ["Astro", "TypeScript", "CSS", "Static Site"],
      image: "/images/projects/mikihub.jpg",
      repoUrl: "https://github.com/rizkiawaluddin30-idk/Mikihub",
      demoUrl: "https://mikihub.my.id"
    },
    {
      name: "Haloo",
      subtitle: "ローカル実行型パーソナルAIチャットアプリ",
      type: "個人制作 · Self-Hosted AI",
      description:
        "広告だらけで高額なAIロールプレイアプリへの不満から自作したプライベートアプリ。Androidクライアント（SvelteKit + Capacitor）からLAN経由でPC上のRustホストとローカルllama.cppモデルへ接続し、カスタムキャラクター、SQLite FTS5長期記憶、関係性エンジンを備えています。",
      tags: ["Rust", "SvelteKit", "Capacitor", "llama.cpp", "SQLite"],
      image: "/images/projects/haloo.jpg",
      privateLabel: "非公開プロジェクト · セルフホスト"
    }
  ],
  publications: [
    {
      title: "Profile Matching手法を用いたソフトウェアエンジニア採用のための意思決定支援システム",
      originalTitle: "Sistem Pendukung Keputusan Penerimaan Karyawan Baru Software Engineer Menggunakan Metode Profile Matching Pada PT. XYZ",
      field: "意思決定支援システム (DSS)",
      publisher: "JUSTIKPEN Vol. 6 No. 1 (2026) · Garuda",
      description:
        "Profile Matching手法を活用し、コンピテンシーギャップに基づいてソフトウェアエンジニア候補者を客観的に評価・順位付けする意思決定支援システムの研究論文です。",
      tags: ["意思決定支援システム", "Profile Matching", "研究"],
      url: "https://garuda.kemdiktisaintek.go.id/documents/detail/6381657",
      ctaLabel: "Garudaで読む"
    },
    {
      title: "Job QuestアプリのUIデザイン設計",
      originalTitle: "Perancangan Desain Antarmuka Pada Aplikasi Job Quest",
      field: "ヒューマンコンピュータインタラクション (HCI)",
      publisher: "ResearchGate",
      description:
        "Job Questアプリにおける直感的でユーザー中心のインターフェース設計に焦点を当てたHCI研究論文です。",
      tags: ["HCI", "UI/UX Design", "研究"],
      url: "https://www.researchgate.net/publication/386853598_Perancangan_Desain_Antarmuka_Pada_Aplikasi_Job_Quest_User_Interface_Design_On_Job_Quest_Application"
    }
  ],
  ui: {
    nav: {
      about: "0x00 自己紹介",
      experience: "0x01 経歴",
      projects: "0x02 制作物",
      certs: "0x03 資格",
      contact: "0x04 連絡先"
    },
    hero: {
      viewProjects: "制作物を見る",
      experience: "経歴",
      github: "GitHub",
      contact: "連絡先"
    },
    sections: {
      about: "自己紹介",
      experience: "経歴",
      workExperience: "// 職歴・インターン",
      organizationalExperience: "// 課外活動・学生団体",
      projects: "主な制作物",
      publications: "// 研究論文",
      certifications: "資格・認定",
      professionalCerts: "// スキル・技術資格",
      activityCerts: "// リーダーシップ・学内活動",
      contact: "連絡先・SNS"
    },
    projects: {
      repo: "GitHub",
      demo: "デモを見る",
      readPaper: "ResearchGateで読む",
      privateProject: "非公開プロジェクト"
    },
    certs: {
      preview: "プレビュー",
      verifyCredly: "Credlyで確認",
      closeModal: "閉じる [ESC]",
      showMore: "もっと見る",
      showLess: "閉じる"
    },
    contact: {
      copy: "コピー",
      copied: "コピー済み!"
    }
  }
};

export const profiles: Record<Locale, ProfileData> = {
  en: enProfile,
  id: idProfile,
  ja: jaProfile
};

export function getProfile(locale: Locale): ProfileData {
  return profiles[locale] ?? enProfile;
}
