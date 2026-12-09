/**
 * Centralized portfolio / CV data for Ahmad Rizki Awaluddin (Rizki / Miki).
 *
 * How to update:
 * - Add new GitHub projects or contributions to the `projects` array below.
 * - Add new work experiences to `experiences`.
 * - Update skills in `skills`, or add new certificates to `certifications`.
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
  repoUrl?: string;
  demoUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issuedOn: string;
  image: string;
  verifyUrl?: string;
}

export interface PublicationItem {
  title: string;
  originalTitle: string;
  field: string;
  publisher: string;
  description: string;
  tags: string[];
  url: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url?: string;
  copyValue?: string;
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
  certifications: CertificationItem[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  contacts: SocialLink[];
}

export const profile: ProfileData = {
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
    alt: "Ahmad Rizki Awaluddin back in high school, cosplaying Gojo Satoru with a face mask",
    caption: "High school throwback, cosplaying Gojo Satoru with a face mask"
  },
  quickFacts: [
    { key: "name", value: "Ahmad Rizki Awaluddin" },
    { key: "alias", value: "Rizki / Miki" },
    { key: "status", value: "Final-Year Student" },
    { key: "focus", value: "Full-Stack Development" },
    { key: "location", value: "Bintaro, South Tangerang" }
  ],
  aboutParagraphs: [
    "Hey, I'm Ahmad Rizki Awaluddin, usually called Rizki, though you can also call me Miki. The nickname comes from my childhood, when my osananajimi kept mispronouncing \"Rizki\". I'm currently a final-year university student based in Bintaro, South Tangerang (Jakarta's finest satellite city), with a strong passion for Full-Stack Development.",
    "Outside of coding, I love gaming, especially Genshin Impact (yep, UID 800, an active Day-1 player!). That hobby also got me into running casual gaming livestreams on TikTok, even when the viewer count is a grand total of 0. I'm also a huge J-Pop fan, particularly back number, their songs hit way too close to home and feel like the soundtrack of my life.",
    "That said, I'm still a student trying to survive and break into the professional world, so lately I've been spending far less time on those hobbies and way more time staring at lines of code in VS Code and research documents in Word."
  ],
  skills: [
    {
      category: "core_stack",
      items: [
        "Tailwind CSS",
        "Bootstrap 5",
        "React & Vite",
        "Express.js",
        "Node.js",
        "Laravel"
      ]
    },
    {
      category: "currently_learning",
      items: [
        "Svelte & SvelteKit (used in this site!)",
        "Vue.js",
        "CodeIgniter",
        "Django",
        "Flask",
        "Ruby",
        "Go Frameworks"
      ]
    },
    {
      category: "data_&_tools",
      items: ["Python", "Pandas", "Tkinter", "MySQL", "Excel", "Git & GitHub"]
    }
  ],
  experiences: [
    {
      role: "Finance Division Intern (R&D & Thesis)",
      company: "PT Kasoem Vision Care",
      period: "Dec 2026 - Unknown",
      status: "Coming Soon",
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
      summary:
        "Interned in the Marketing division (CRM team) back when I was still figuring out my career path. Day-to-day work revolved around crunching hundreds of thousands of customer rows in Excel for marketing needs, definitely not your typical developer role.",
      highlightLabel: "Late-Game Comeback",
      highlight:
        "As a parting gift at the end of my internship, I built a desktop data-processing app using Python, Pandas, and Tkinter to make handling Excel customer data much faster, easier, and more accurate, bringing my inner developer back in the late game.",
      tags: ["Python", "Pandas", "Tkinter", "Excel", "CRM Data"]
    }
  ],
  certifications: [
    {
      title: "MBKM Mandiri Internship Certificate",
      issuer: "PT Kasoem Internship",
      issuedOn: "Dec 31, 2025",
      image: "/images/kasoem-mbkm-cert.jpg"
    },
    {
      title: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM SkillsBuild",
      issuedOn: "Oct 09, 2025",
      image: "/images/ibm-granite-cert.jpg",
      verifyUrl: "https://www.credly.com/badges/9e62003e-0d3a-4cc9-a928-b8df32936592"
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
      repoUrl: "https://github.com/rizkiawaluddin30-idk/studyplan",
      demoUrl: "https://studyplan.cloud"
    },
    {
      name: "BDSorter",
      subtitle: "CRM Birthday Excel-to-Qiscus CSV Sorter",
      type: "Internship Project · PT Kasoem",
      description:
        "A desktop automation app built with Python, Pandas, and Tkinter as a farewell gift during my PT Kasoem internship. Splits customer Excel sheets by birth date (1-31), normalizes phone numbers, and exports Qiscus-ready CSVs across Hearing and Vision customer segments.",
      tags: ["Python", "Pandas", "Tkinter", "OpenPyXL", "Excel Automation"],
      repoUrl: "https://github.com/rizkiawaluddin30-idk/bdsorter"
    },
    {
      name: "mikinoshibi",
      subtitle: "Personal About Me & CV Website",
      type: "Personal Project · Static Site",
      description:
        "My personal About Me and CV website (yes, the one you're looking at right now!), built with SvelteKit and a dark terminal-minimalist aesthetic.",
      tags: ["SvelteKit", "Svelte 5", "TypeScript", "Vite", "Vercel"],
      repoUrl: "https://github.com/rizkiawaluddin30-idk/shibi",
      demoUrl: "https://amiki.my.id"
    },
    {
      name: "Wildan Portfolio",
      subtitle: "Editorial Assurance Dossier",
      type: "Client Project · WebAssembly",
      description:
        "A custom personal portfolio and editorial assurance dossier built for Wildan Musyafa Hadzami, CTT, CPTT, powered by Rust, WebAssembly, and TypeScript.",
      tags: ["Rust", "WebAssembly", "TypeScript", "Vite", "Vercel"],
      repoUrl: "https://github.com/rizkiawaluddin30-idk/porto-wildan",
      demoUrl: "https://porto-wildan-dusky.vercel.app"
    }
  ],
  publications: [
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
  contacts: [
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
      handle: "@rzki9820",
      url: "https://www.youtube.com/@rzki9820"
    }
  ]
};
