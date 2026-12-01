import { 
  SiHtml5, SiCss3, SiJavascript, SiPhp, SiLaravel, SiTailwindcss, 
  SiKotlin, SiMysql, SiReact, SiFigma, SiCanva, SiTypescript, 
  SiNextdotjs, SiNodedotjs, SiExpress, SiPostgresql, SiSupabase, 
  SiExpo, SiPostman, SiGithub
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import MidtransIcon from "../components/icons/MidtransIcon";

import project1 from '../assets/project-1.webp';
import project2 from '../assets/project-2.jpg';
import project3 from '../assets/project-3.png';
import project4 from '../assets/project-4.jpg';
import projectSkripsi from '../assets/project-skripsi.webp'
import projectJsDiecast from '../assets/project-jsdiecast.webp';
import projectKawitan from '../assets/project-kawitan.webp';

// Foto Journey: semua file .webp di src/assets/journey/<folder>/ otomatis terbaca,
// lalu diurutkan berdasarkan nomor nama file (1.webp, 2.webp, 3.webp, ...)
const journeyPhotoFiles = import.meta.glob('../assets/journey/*/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const journeyPhotos = (folder: string) =>
    Object.keys(journeyPhotoFiles)
        .filter((path) => path.includes(`/journey/${folder}/`))
        .sort((a, b) => parseInt(a.split('/').pop()!) - parseInt(b.split('/').pop()!))
        .map((path) => journeyPhotoFiles[path]);

// Menu navbar (Home tidak perlu: klik logo NIKOHOC sudah kembali ke atas)
export const navLinks = [
    { name: "About", href: "about" },
    { name: "Journey", href: "journey" },
    { name: "Projects", href: "projects" },
    { name: "Tools", href: "tools" },
    { name: "Contact", href: "contact" },
];

export const personal = {
    name: "Nikolas Henrik Owen Chan",
    nickname: "NikoHoc",
    role: [
        "Informatics Graduate @PCU;",
        "Fullstack Developer;",
        "Mobile Developer;",
        "UI / UX Designer;",
        "Retail Trader;"
    ],
    currently: "Actively seeking full-time opportunities & open to collaborations.",
    currentlyShort: "Open to work & collaborations", // versi pendek untuk layar HP (muat 1 baris)
    briefDescription: "Web and mobile systems built for real business needs.",
    description: "I'm a software engineer, graduated in Informatics from Petra Christian University. I turn ideas into working web and mobile products, handling every layer from the database and APIs to the interface people actually use. I focus on systems that are easy to use and solve real business problems, utilizing AI tools to speed up my workflow.",
    location: "Surabaya, Indonesia",
    university: "Petra Christian University",
    interests: [
        { title: "Problem-solving systems", text: "Building web, mobile, and management systems that fix real operational problems." },
        { title: "Teamwork & adaptability", text: "Working with different teams and picking up new tools when a project needs them." },
        { title: "Financial markets", text: "Following the markets. Always up for a talk about investing and trading." }
    ],
    contact: {
        headline: "Got an Idea? Let's Talk!",
        ctaLines: ["Got an idea?", "Let's talk."], // judul raksasa di section Contact (baris ke-2 berwarna biru)
        description: "Open for new opportunities and collaborations. Have a project in mind? Let's build something amazing together!\nP.S. Always open to chat about coding, market conditions, or trading, and investing.",
        phone: "+62 812-5702-6600",
        location: "Surabaya, Indonesia"
    },
    socials: {
        gmail: "mailto:niko.owen88@gmail.com",
        email_address: "niko.owen88@gmail.com",
        instagram: "https://www.instagram.com/niko_hoc/",
        linkedin: "https://www.linkedin.com/in/nikohoc/",
        github: "https://www.github.com/nikohoc",
        discord: "https://discord.com/users/467926554245332993",
    }
};

// Pita teks berjalan di bawah section About (easter egg: pesan Master Roshi, Dragon Ball)
export const quotes = {
    v1: ["Work hard", "Study well", "Eat and sleep plenty"],
    v2: ["Consistency", "Discipline"],
    v3: ["Keep moving forward"], // di bawah section Journey
    v4: ["Stay curious", "Keep learning"], // di bawah section Tools
};

export const journey = [
    {
        id: 1,
        yearRange: "Present",
        title: "Software Engineer, Freelance",
        location: "Hybrid Remote",
        description: [
            "Delivering end-to-end software development services, specializing in custom web applications, complex management systems, and cross-platform mobile apps.",
            "Highly adaptable and flexible, readily exploring and mastering new frameworks to meet unique project demands and resolve specific problems.",
            "Preferred Tech Stack: React.js, Next.js, Node.js, Express.js, React Native, Expo."
        ],
        photos: [] as string[], // belum ada foto
    },
    {
        id: 5, // id cukup unik; urutan tampil mengikuti urutan di daftar ini
        yearRange: "Aug 2026 - Present",
        title: "Full-stack Developer, Kawitan Perkasa",
        location: "On-site, Surabaya",
        description: [
            "Building a copier rental module inside the company's ERP: contracts, meter readings, automated invoicing, and rental reports.",
            "Added rental asset accounting (depreciation, prepaid deposits, cash flow) integrated with the existing stock and finance modules.",
            "Working directly with management and the admin team, from design approval to a tested production release."
        ],
        photos: journeyPhotos("kawitan"),
    },
    {
        id: 6,
        yearRange: "Jul 2026 - Present",
        title: "Mobile Developer, JS Diecast",
        location: "Freelance",
        description: [
            "Built the JS Diecast shopping and pre-order app for Android and iOS from scratch with React Native, Expo, and TypeScript.",
            "Worked with the client's backend team on the APIs, and integrated Midtrans payments, J&T Express shipping, and WhatsApp OTP.",
            "Released on Google Play and the App Store in November 2026, with 100+ downloads on each store."
        ],
        photos: journeyPhotos("jsdiecast"),
    },
    {
        id: 2,
        yearRange: "Sep 2024 - Dec 2024",
        title: "Android Developer, Bangkit Academy",
        location: "Remote",
        description: [
            "Completed an intensive learning path in Android Development using Kotlin.",
            "Collaborated with a cross-university team to manage and deliver a comprehensive Capstone Project.",
            "Honed essential industry soft skills including project management, communication, and adaptability."
        ],
        photos: journeyPhotos("bangkit"),
    },
    {
        id: 3,
        yearRange: "Jul 2022 - Sep 2026",
        title: "Informatics Graduate, Petra Christian University",
        location: "Surabaya, Indonesia",
        description: [
            "Graduated with a GPA of 3.54/4.00.",
            "Gained a comprehensive understanding of Computer Science fundamentals, from algorithms, data structures, system design, and building scalable web/mobile applications.",
            "Specializing in Fullstack Web Development and Relational Database Management."
        ],
        photos: journeyPhotos("pcu"),
    },
    {
        id: 4,
        yearRange: "Jul 2019 - May 2022",
        title: "MIPA Student, SMAK Kolese Santo Yusup",
        location: "Malang, Indonesia",
        description: [
            "Majored in Mathematics and Natural Sciences (MIPA), graduating with a solid average of 89.49/100.",
            "Built a strong foundation in analytical thinking and scientific principles for higher education.",
            "Developed independence, discipline, and adaptability through 3 years of dormitory living."
        ],
        photos: journeyPhotos("kosayu"),
    },
];

// Bentuk data satu project.
// link    = satu tombol (GitHub / website). Boleh dikosongkan kalau kodenya milik klien.
// stores  = untuk aplikasi: tombol App Store + Google Play (menggantikan link).
// extraLink = tautan tambahan di bawah Overview (mis. Instagram toko klien).
// sections = isi tambahan di jendela detail (case study), tiap bagian berisi paragraf dan/atau poin.
export type ProjectSection = { heading: string; text?: string; points?: string[] };
export type ProjectItem = {
    id: number;
    title: string;
    subtitle: string;
    date: string;
    description: string;
    image: string;
    tools: string[];
    link?: string;
    stores?: { appStore: string; playStore: string };
    extraLink?: { label: string; href: string };
    sections?: ProjectSection[];
};

export const projects: ProjectItem[] = [
  {
    id: 6, // id cukup unik; urutan tampil mengikuti urutan di daftar ini
    title: "JS Diecast Shopping App",
    subtitle: "Client Project",
    date: "2026",
    description: "A shopping and pre-order app for Android and iOS, built from scratch for JS Diecast, an official MINI GT diecast dealer in Indonesia. Customers shop ready-stock items, flash sales, and pre-orders, pay in-app through Midtrans, and track their J&T Express shipments. I was the sole mobile developer, working directly with the client and alongside their backend team.",
    image: projectJsDiecast,
    tools: ["React Native", "Expo", "TypeScript", "NativeWind", "Reanimated", "Midtrans", "J&T Express API", "Fonnte", "Firebase"],
    stores: {
      appStore: "https://apps.apple.com/id/app/js-diecast/id6836690110",
      playStore: "https://play.google.com/store/apps/details?id=com.jsthobbiesindo.jsdiecast",
    },
    extraLink: { label: "Visit the JS Diecast store on Instagram", href: "https://www.instagram.com/jsdiecast.id" },
    sections: [
      {
        heading: "Highlights",
        points: [
          "Midtrans checkout (QRIS, virtual accounts, cards, e-wallets) taken from setup to production.",
          "J&T Express shipping rates, live tracking, and proof-of-delivery photos.",
          "Pre-orders with down payments, points and membership, complaints, and refunds.",
          "Smooth on low-end phones: React Compiler, native-driver animations, and image caching.",
          "Released after a 14-day closed test, approved by the App Store on the first submission, with 100+ downloads on each store.",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Copier Rental & Billing System",
    subtitle: "Work Project",
    date: "2026",
    description: "PT. Kawitan Kian Perkasa, a copier and printer sales and rental company in Surabaya, ran sales, purchasing, inventory, and finance on an in-house ERP, but rentals were still on paper. I designed and built the rental module inside that system, working directly with management and the admin team.",
    image: projectKawitan,
    tools: ["CodeIgniter 3", "PHP", "MariaDB", "jQuery", "Bootstrap", "DataTables", "Select2", "XAMPP"],
    sections: [
      {
        heading: "The Case",
        text: "Rental invoices were written by hand from meter readings, free-copy quotas, tiered prices, and taxes. Returned machines distorted the cost of sales stock, and nobody could see whether a rental machine was profitable.",
      },
      {
        heading: "What I Developed",
        points: [
          "Contracts, delivery notes, machine swaps, extensions, and early termination.",
          "Monthly meter readings turned into automated invoices with tiered click charges, VAT, and withholding tax.",
          "Rental asset accounting: per-machine book value, automatic depreciation, prepaid deposits, and cash-flow entries.",
          "Reports (revenue, receivables, gross profit per machine) and printouts matching the company's paper documents.",
        ],
      },
      {
        heading: "Integrating with the Existing System",
        text: "The module reuses the existing customers, products, stock ledger, cash flow, and permissions instead of duplicating them, so daily sales and purchasing kept working. It went live through a re-runnable migration tested on a copy of the live database: zero errors and no unintended data changes.",
      },
      {
        heading: "Challenges & Solutions",
        points: [
          "Mid-month machine swaps: meter cards are chained so one invoice covers the whole period.",
          "Prepaid rent: kept as cash, recognized monthly, then forfeited or refunded per machine.",
          "A warehouse ID conflict in the live database: moved with all its stock through cascading foreign keys, then verified product by product.",
        ],
      },
      {
        heading: "Outcome",
        text: "Rentals moved from handwritten receipts to one system, management can see profit per machine, and sales stock costs are no longer mixed with rental machines. The module added 21 new tables, 6 printed documents, and 5 reports.",
      },
    ],
  },
  {
    id: 1,
    title: "Multi-Branch POS & Mobile Ordering App",
    subtitle: "Final Year Project",
    date: "2026",
    description: "Developed a multi-branch POS web system and a mobile ordering app as my Final Year Project to digitize operations at my family's restaurant. The system features a user-friendly internal staff dashboard paired with an online ordering app that includes an integrated payment gateway. Built using a RESTful API for seamless data communication, the platform is reliably deployed on Hostinger. Impact & Results: Accelerated operational efficiency with 92% faster receipt generation and a 97% reduction in daily reporting time.",
    image: projectSkripsi,
    tools: ["Next.js", "Node.js", "Express.js", "React Native", "Expo Go", "Supabase", "Midtrans", "Hostinger"],
    link: "https://github.com/NikoHoc/fyp-frontend-web"
  },
  {
    id: 2,
    title: "Gereja Katolik Gembala Yang Baik Surabaya",
    subtitle: "Client Project",
    date: "2025",
    description: "Official website and admin dashboard for GYB Catholic Church Surabaya, created to help spread church information to the congregation and allow admins to easily update church data.",
    image: project1,
    tools: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    link: "https://parokigyb.or.id/"
  },
  {
    id: 3,
    title: "Nourish - Stunting Application",
    subtitle: "Bangkit Academy Capstone Project",
    date: "2024",
    description: "A Bangkit Academy Capstone Project built by a cross-university team. As the Mobile Developer, I integrated the Android app with Cloud REST APIs and Machine Learning models to effectively detect and monitor stunting levels.",
    image: project2,
    tools: ["Kotlin", "Cloud", "ML Model"],
    link: "https://github.com/Stunting-Detection-App"
  },
  {
    id: 4,
    title: "Easy Kos",
    subtitle: "University Course Project",
    date: "2024",
    description: "A comprehensive boarding house management system for my class final project serving admins, owners, and tenants. Features a seamless payment gateway integration via Midtrans and a modern, responsive UI built with daisyUI.",
    image: project3,
    tools: ["Laravel", "PHP", "Tailwind CSS", "daisyUI", "MySQL", "Midtrans"],
    link: "https://github.com/NikoHoc/easy-kos"
  },
  {
    id: 5,
    title: "Mocktify",
    subtitle: "University Course Project",
    date: "2025",
    description: "A fully functional Spotify clone web application for my class final project. Built using Next.js and Supabase, featuring music playback utilizing the official Spotify Web API.",
    image: project4,
    tools: ["Next.js", "Tailwind CSS", "Supabase", "Spotify Web API"],
    link: "https://github.com/NikoHoc/mocktify"
  },
];
// Kelompok untuk tab filter di section Tools (satu tool boleh masuk lebih dari satu kelompok)
export const toolGroups = ["Frontend", "Backend", "Mobile", "Database", "Payment", "Tools"] as const;

// color = warna logo (untuk kotak gelap), glow = warna cahaya saat kotak di-hover (warna brand), isFavorite = dipakai sehari-hari (titik biru)
export const toolsData = [
  // Frontend
  { name: "HTML5", category: "Markup Language", icon: SiHtml5, color: "text-orange-600", glow: "#E34F26", isFavorite: false, groups: ["Frontend"] },
  { name: "CSS3", category: "Style Sheet", icon: SiCss3, color: "text-blue-600", glow: "#1572B6", isFavorite: false, groups: ["Frontend"] },
  { name: "JavaScript", category: "Programming Language", icon: SiJavascript, color: "text-yellow-400", glow: "#F7DF1E", isFavorite: true, groups: ["Frontend", "Backend"] },
  { name: "TypeScript", category: "Programming Language", icon: SiTypescript, color: "text-blue-600", glow: "#3178C6", isFavorite: true, groups: ["Frontend", "Backend"] },
  { name: "React.js", category: "JavaScript Library", icon: SiReact, color: "text-cyan-500", glow: "#61DAFB", isFavorite: true, groups: ["Frontend"] },
  { name: "Next.js", category: "React Framework", icon: SiNextdotjs, color: "text-white", glow: "#94A3B8", isFavorite: true, groups: ["Frontend"] },
  { name: "Tailwind CSS", category: "CSS Framework", icon: SiTailwindcss, color: "text-cyan-500", glow: "#38BDF8", isFavorite: true, groups: ["Frontend"] },
  // Backend
  { name: "Node.js", category: "JavaScript Runtime", icon: SiNodedotjs, color: "text-green-600", glow: "#5FA04E", isFavorite: true, groups: ["Backend"] },
  { name: "Express.js", category: "Node.js Framework", icon: SiExpress, color: "text-gray-200", glow: "#94A3B8", isFavorite: true, groups: ["Backend"] },
  { name: "PHP", category: "Programming Language", icon: SiPhp, color: "text-indigo-500", glow: "#777BB4", isFavorite: false, groups: ["Backend"] },
  { name: "Laravel", category: "PHP Framework", icon: SiLaravel, color: "text-red-600", glow: "#FF2D20", isFavorite: false, groups: ["Backend"] },
  { name: "Supabase", category: "Backend-as-a-Service", icon: SiSupabase, color: "text-emerald-500", glow: "#3ECF8E", isFavorite: true, groups: ["Backend", "Database"] },
  { name: "Midtrans", category: "Payment Gateway", icon: MidtransIcon, color: "", glow: "#2F80C1", isFavorite: true, groups: ["Payment"] },
  // Mobile
  { name: "React Native", category: "Mobile Framework", icon: SiReact, color: "text-cyan-500", glow: "#61DAFB", isFavorite: true, groups: ["Mobile"] },
  { name: "Expo Go", category: "React Native Toolchain", icon: SiExpo, color: "text-white", glow: "#94A3B8", isFavorite: true, groups: ["Mobile"] },
  { name: "NativeWind", category: "Styling System", icon: SiTailwindcss, color: "text-cyan-500", glow: "#38BDF8", isFavorite: true, groups: ["Mobile"] },
  { name: "Kotlin", category: "Programming Language", icon: SiKotlin, color: "text-purple-600", glow: "#7F52FF", isFavorite: false, groups: ["Mobile"] },
  // Database
  { name: "PostgreSQL", category: "Relational Database", icon: SiPostgresql, color: "text-blue-500", glow: "#4169E1", isFavorite: true, groups: ["Database"] },
  { name: "MySQL", category: "Relational Database", icon: SiMysql, color: "text-sky-400", glow: "#4479A1", isFavorite: false, groups: ["Database"] },
  // Tools
  { name: "GitHub", category: "Version Control", icon: SiGithub, color: "text-white", glow: "#94A3B8", isFavorite: true, groups: ["Tools"] },
  { name: "VS Code", category: "Code Editor", icon: VscVscode, color: "text-blue-500", glow: "#007ACC", isFavorite: true, groups: ["Tools"] },
  { name: "Postman", category: "API Platform", icon: SiPostman, color: "text-orange-500", glow: "#FF6C37", isFavorite: false, groups: ["Tools"] },
  { name: "Figma", category: "Design Tool", icon: SiFigma, color: "text-rose-500", glow: "#F24E1E", isFavorite: false, groups: ["Tools"] },
  { name: "Canva", category: "Design Tool", icon: SiCanva, color: "text-teal-500", glow: "#00C4CC", isFavorite: false, groups: ["Tools"] },
];