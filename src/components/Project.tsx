import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { projects, quotes } from "../data/index";
import ScrollReveal from "./ScrollReveal";
import Marquee from "./Marquee";

type ProjectType = (typeof projects)[number];

// Kartu bergantian putih / gelap supaya tumpukannya kontras di atas latar biru
const themes = [
    { card: "bg-white text-gray-900", muted: "text-gray-600", accent: "text-blue-600", chip: "border-gray-200 bg-gray-100 text-gray-700", ghost: "border-gray-300 text-gray-900 hover:border-gray-900", number: "text-gray-200" },
    { card: "bg-[#0b1426] text-white", muted: "text-gray-300", accent: "text-blue-400", chip: "border-white/10 bg-white/10 text-gray-200", ghost: "border-white/25 text-white hover:border-white", number: "text-white/10" },
];

// ===== Pengaturan efek tumpukan horizontal =====
const STEP = 65; // jarak scroll per kartu (persen tinggi layar). Makin besar = pergantian makin pelan
const HOLD = 30; // jarak scroll tambahan setelah kartu terakhir masuk, supaya tumpukan lengkap sempat terlihat

// true di layar >= 768px
const useIsDesktop = () => {
    const query = "(min-width: 768px)";
    const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = () => setIsDesktop(mq.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    return isDesktop;
};

// ===== Gambar project: selalu utuh (tidak dipotong), sisa ruang diisi versi buram dari gambar yang sama =====
const ProjectImage = ({ src, alt }: { src: string; alt: string }) => (
    <div className="relative min-h-[100px] flex-1 overflow-hidden rounded-2xl bg-neutral-900 md:h-full md:flex-none">
        <img src={src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
        <img
            src={src}
            alt={alt}
            loading="lazy"
            className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
    </div>
);

// Isi kartu muncul berurutan saat kartu masuk layar
const contentStagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const itemUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

// ===== Satu kartu project =====
type CardProps = {
    project: ProjectType;
    index: number;
    total: number;
    arrived: MotionValue<number>;
    peekRef: RefObject<number>;
    peek: number;
    stacked: boolean;
    covered: boolean;
    onOpen: () => void;
    onReveal: () => void;
};

const ProjectCard = ({ project, index, total, arrived, peekRef, peek, stacked, covered, onOpen, onReveal }: CardProps) => {
    const reduceMotion = useReducedMotion();
    const theme = themes[index % themes.length];
    const isGithub = project.link.includes("github");
    const visibleTools = project.tools.slice(0, 4);
    const moreTools = project.tools.length - visibleTools.length;

    // Kartu masuk dari kanan layar, berhenti sedikit di kanan kartu sebelumnya (tepi kiri kartu lama tetap mengintip)
    const x = useTransform(arrived, (a) => {
        if (index === 0) return 0;
        const t = Math.min(Math.max(a - (index - 1), 0), 1);
        const eased = 1 - (1 - t) * (1 - t);
        return (1 - eased) * window.innerWidth + eased * index * peekRef.current;
    });
    // Kartu yang sudah tertimpa sedikit mengecil (efek kedalaman)
    const scale = useTransform(arrived, (a) => 1 - 0.035 * Math.min(Math.max(a - index, 0), total - 1 - index));

    return (
        <motion.div
            style={stacked ? { x, scale, width: `calc(100% - ${(total - 1) * peek}px)` } : undefined}
            className={`${stacked ? "absolute inset-y-0 left-0 origin-left" : "relative h-[620px] md:h-[540px]"} ${covered ? "cursor-pointer" : ""}`}
            // Kartu yang tertimpa: klik tepinya atau fokus keyboard ke dalamnya = geser kembali ke kartu itu
            onClick={covered ? onReveal : undefined}
            onFocusCapture={onReveal}
        >
            <motion.article
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ amount: 0.5 }}
                variants={contentStagger}
                // will-change-transform: kartu digambar sekali jadi "lapisan" sendiri, lalu digeser/dikecilkan oleh GPU (tidak digambar ulang tiap scroll)
                className={`group flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-4 will-change-transform shadow-[-18px_0_40px_rgba(2,6,23,0.35)] sm:p-6 md:grid md:grid-cols-[1.1fr_1fr] md:gap-8 md:p-8 ${theme.card}`}
            >
                <ProjectImage src={project.image} alt={project.title} />

                <div className="flex min-h-0 flex-col">
                    <motion.div variants={itemUp} className="flex items-start justify-between gap-4">
                        <p className={`pt-1 text-xs font-semibold uppercase tracking-wider ${theme.accent}`}>
                            {project.subtitle} <span aria-hidden="true">·</span> {project.date}
                        </p>
                        <span aria-hidden="true" className={`font-display text-4xl leading-none md:text-7xl ${theme.number}`}>
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    </motion.div>

                    <motion.h3 variants={itemUp} className="mt-1 line-clamp-2 font-poppins text-xl font-bold leading-tight md:text-3xl">
                        {project.title}
                    </motion.h3>

                    {/* HP dengan layar pendek: deskripsi cukup 2 baris supaya isi kartu tidak terpotong */}
                    <motion.p variants={itemUp} className={`mt-3 line-clamp-3 text-sm leading-relaxed max-md:[@media(max-height:720px)]:line-clamp-2 md:line-clamp-4 md:text-base ${theme.muted}`}>
                        {project.description}
                    </motion.p>

                    <motion.ul variants={itemUp} className="mt-4 flex flex-wrap gap-2" aria-label="Tools">
                        {visibleTools.map((tool) => (
                            <li key={tool} className={`rounded-full border px-3 py-1 text-xs font-medium ${theme.chip}`}>{tool}</li>
                        ))}
                        {moreTools > 0 && (
                            <li className={`rounded-full border border-dashed px-3 py-1 text-xs font-medium ${theme.chip}`}>+{moreTools} more</li>
                        )}
                    </motion.ul>

                    <motion.div variants={itemUp} className="mt-auto flex gap-3 pt-5">
                        <button
                            type="button"
                            onClick={onOpen}
                            className={`inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors sm:flex-none sm:px-5 ${theme.ghost}`}
                        >
                            Details
                        </button>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500 sm:flex-none sm:px-5"
                        >
                            {isGithub ? "View code" : "Visit site"}
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    </motion.div>
                </div>
            </motion.article>
        </motion.div>
    );
};

// ===== Modal detail project =====
const ProjectModal = ({ project, onClose }: { project: ProjectType; onClose: () => void }) => {
    const closeRef = useRef<HTMLButtonElement>(null);
    const isGithub = project.link.includes("github");

    // Kunci scroll halaman, fokus ke tombol tutup, tutup dengan tombol Esc
    useEffect(() => {
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ scale: 0.95, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 30, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#0b1426] text-white shadow-2xl"
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup detail project"
                    className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                >
                    <X size={20} aria-hidden="true" />
                </button>

                <div className="relative h-48 w-full shrink-0 bg-neutral-900 sm:h-64">
                    <img src={project.image} alt={project.title} className="h-full w-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1426] via-transparent to-transparent" />
                </div>

                <div className="overflow-y-auto p-6 sm:p-8" style={{ scrollbarWidth: "thin" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.subtitle} <span aria-hidden="true">·</span> {project.date}
                    </p>
                    <h2 id="project-modal-title" className="mt-1 font-poppins text-2xl font-bold sm:text-3xl">{project.title}</h2>

                    <h3 className="mt-6 font-semibold">Overview</h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-300 sm:text-base">{project.description}</p>

                    <h3 className="mt-6 font-semibold">Technologies</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                            <li key={tool} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-200 sm:text-sm">{tool}</li>
                        ))}
                    </ul>
                </div>

                <div className="shrink-0 border-t border-white/10 p-6">
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                        {isGithub ? "View code on GitHub" : "Visit site"}
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Project = () => {
    const isDesktop = useIsDesktop();
    const reduceMotion = useReducedMotion();
    const stacked = !reduceMotion;
    const total = projects.length;
    const [modalData, setModalData] = useState<ProjectType | null>(null);
    const closeModal = useCallback(() => setModalData(null), []);

    // Seberapa banyak tepi kartu lama yang mengintip
    const peek = isDesktop ? 28 : 10;

    // Posisi menempel area kartu: tepat di tengah ruang layar di bawah navbar.
    // Kalau layarnya pendek, minimal 16px di bawah navbar.
    const stickyRef = useRef<HTMLDivElement>(null);
    const navH = isDesktop ? 81 : 65;
    const [stickyTop, setStickyTop] = useState(navH + 16);
    useEffect(() => {
        const el = stickyRef.current;
        if (!el) return;
        const update = () => {
            const centered = navH + (window.innerHeight - navH - el.offsetHeight) / 2;
            setStickyTop(Math.max(navH + 16, Math.round(centered)));
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", update);
        };
    }, [navH]);

    const peekRef = useRef(peek);
    const stickyTopRef = useRef(stickyTop);
    useEffect(() => {
        peekRef.current = peek;
        stickyTopRef.current = stickyTop;
    }, [peek, stickyTop]);

    // "arrived" = berapa kartu yang sudah masuk (0 sampai total-1, boleh pecahan saat kartu sedang bergeser).
    // Dihitung dari seberapa jauh area tumpukan sudah di-scroll sejak menempel.
    const trackRef = useRef<HTMLDivElement>(null);
    const spacerRef = useRef<HTMLDivElement>(null);
    const scrollSpan = (total - 1) * STEP + HOLD;
    const stepPx = () => ((spacerRef.current?.offsetHeight ?? 0) * STEP) / scrollSpan;
    const { scrollY } = useScroll();
    const arrived = useTransform(scrollY, () => {
        const track = trackRef.current;
        const step = stepPx();
        if (!track || !step) return 0;
        const scrolled = stickyTopRef.current - track.getBoundingClientRect().top;
        return Math.min(Math.max(scrolled / step, 0), total - 1);
    });
    const barScale = useTransform(arrived, (a) => (a + 1) / total);
    const [current, setCurrent] = useState(0);
    useMotionValueEvent(arrived, "change", (a) => setCurrent(Math.round(a)));

    // Geser halaman sampai kartu ke-i tampil paling depan
    const revealCard = (i: number) => {
        const track = trackRef.current;
        if (!stacked || !track || Math.round(arrived.get()) === i) return;
        const top = track.getBoundingClientRect().top + window.scrollY - stickyTopRef.current + i * stepPx();
        window.scrollTo({ top, behavior: "smooth" });
    };

    return (
        <section id="projects" className="bg-grain-blue pt-24 text-white">
            {/* TUMPUKAN KARTU HORIZONTAL: judul + kartu menempel di tengah layar, scroll ke bawah = kartu berikutnya masuk dari kanan.
                Judul ikut menempel, baru ter-scroll pergi setelah kartu terakhir selesai.
                Spacer di bawahnya yang memberi jarak scroll (bukan margin, supaya area yang menempel tidak terdorong). */}
            <div ref={trackRef}>
                <div ref={stickyRef} className={stacked ? "sticky overflow-clip" : ""} style={stacked ? { top: stickyTop } : undefined}>
                    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        {/* HEADER: masuk & keluar dari kiri; garis bawah sepanjang teks judul */}
                        <ScrollReveal from="left" className="mb-6 md:mb-8">
                            <div className="w-fit">
                                <h2 className="mb-2 font-poppins text-4xl font-bold text-white">Projects</h2>
                                <div className="h-0.5 w-full rounded-full bg-blue-300"></div>
                            </div>
                            <p className="mt-3 font-mono text-sm italic text-blue-100/70">// My recent works...</p>
                        </ScrollReveal>

                        <div className={stacked ? "relative h-[clamp(440px,calc(100svh-280px),620px)] md:h-[clamp(420px,calc(100svh-300px),540px)]" : "flex flex-col gap-6"}>
                            {projects.map((project, index) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                    total={total}
                                    arrived={arrived}
                                    peekRef={peekRef}
                                    peek={peek}
                                    stacked={stacked}
                                    covered={stacked && index < current}
                                    onOpen={() => setModalData(project)}
                                    onReveal={() => revealCard(index)}
                                />
                            ))}
                        </div>

                        {/* Penanda posisi: nomor project + garis progres */}
                        {stacked && (
                            <div className="mt-5 flex items-center gap-4">
                                <span className="font-mono text-sm tabular-nums text-white">
                                    {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                                </span>
                                <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15">
                                    <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-white" />
                                </div>
                                <span className="hidden text-xs uppercase tracking-widest text-blue-100/70 sm:block">Scroll</span>
                            </div>
                        )}
                    </div>
                </div>
                {stacked && <div ref={spacerRef} aria-hidden="true" style={{ height: `${scrollSpan}svh` }} />}
            </div>

            {/* PITA QUOTE: selebar layar, menempel langsung ke section berikutnya */}
            <div className="mt-12">
                <Marquee items={quotes.v2} duration={45} />
            </div>

            <AnimatePresence>
                {modalData && <ProjectModal project={modalData} onClose={closeModal} />}
            </AnimatePresence>
        </section>
    );
};

export default Project;