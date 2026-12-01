import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, X } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { SiApple, SiGoogleplay, SiInstagram } from "react-icons/si";
import { projects, quotes } from "../data/index";
import ScrollReveal from "./ScrollReveal";
import Marquee from "./Marquee";

type ProjectType = (typeof projects)[number];

// Jumlah kolom grid sesuai lebar layar: HP 1, tablet 2, desktop 3
const useColumns = () => {
    const get = () => (window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 768px)").matches ? 2 : 1);
    const [columns, setColumns] = useState(get);
    useEffect(() => {
        const onResize = () => setColumns(get());
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return columns;
};

// ===== Satu kartu project =====
type CardProps = {
    project: ProjectType;
    column: number; // posisi kolom (0, 1, 2) untuk efek berurutan kiri ke kanan
    onOpen: () => void;
};

const ProjectCard = ({ project, column, onOpen }: CardProps) => {
    const reduceMotion = useReducedMotion();
    const isGithub = project.link?.includes("github");
    const visibleTools = project.tools.slice(0, 3);
    const moreTools = project.tools.length - visibleTools.length;

    // ===== Animasi masuk: sekali jalan (0,7 detik) begitu kartu masuk layar, tidak tergantung kecepatan scroll =====
    // Naik + membesar + muncul, berurutan kiri ke kanan (kolom kanan sedikit tertunda).
    // Saat kartu keluar layar, kartu disembunyikan lagi supaya animasinya diputar ulang waktu kembali.
    const popVariants: Variants = {
        hidden: { opacity: 0, y: 70, scale: 0.92 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: column * 0.12 } },
    };

    // Yang dipantau masuk/keluar layar adalah pembungkus luar yang TIDAK ikut bergerak.
    // Kalau kartu yang bergerak itu sendiri yang dipantau, saat posisi scroll pas di batas kartu bisa
    // bolak-balik muncul/hilang (flicker): turun 70px -> masuk layar lagi -> naik -> keluar lagi.
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inView = useInView(wrapperRef, { amount: 0.25, margin: "-12% 0px -8% 0px" });

    return (
        <div ref={wrapperRef} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
        <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion || inView ? "show" : "hidden"}
            variants={popVariants}
            className="h-full will-change-[transform,opacity]"
        >
            <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0b1426] p-3 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_24px_60px_-24px_rgba(59,130,246,0.55)]">
                {/* GAMBAR: selalu utuh, sisa ruang diisi versi buram dari gambar yang sama */}
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-neutral-900">
                    <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                </div>

                {/* ISI */}
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.subtitle} <span aria-hidden="true" className="text-blue-400/50">·</span> <span className="text-gray-400">{project.date}</span>
                    </p>
                    <h3 className="mt-2 line-clamp-2 font-poppins text-xl font-bold leading-snug text-white">{project.title}</h3>

                    {/* Deskripsi & tech stack lengkap ada di jendela "View details"; di kartu cukup 3 tech stack + sisanya */}
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                        {visibleTools.map((tool) => (
                            <li key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">{tool}</li>
                        ))}
                        {moreTools > 0 && (
                            <li className="rounded-full border border-dashed border-white/15 px-3 py-1 text-xs font-medium text-gray-400">
                                +{moreTools}
                                <span className="sr-only"> more</span>
                            </li>
                        )}
                    </ul>

                    {/* TOMBOL: detail (buka jendela) + link keluar (lingkaran).
                        Aplikasi: 2 lingkaran (App Store & Google Play). Kode milik klien: tanpa link keluar */}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        <button
                            type="button"
                            onClick={onOpen}
                            className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-gray-900"
                        >
                            View details
                        </button>
                        {project.stores ? (
                            <div className="flex gap-2">
                                <a
                                    href={project.stores.appStore}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Download ${project.title} on the App Store`}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500"
                                >
                                    <SiApple size={18} aria-hidden="true" />
                                </a>
                                <a
                                    href={project.stores.playStore}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Get ${project.title} on Google Play`}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500"
                                >
                                    <SiGoogleplay size={16} aria-hidden="true" className="translate-x-px" />
                                </a>
                            </div>
                        ) : project.link ? (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={isGithub ? `View code of ${project.title} on GitHub` : `Visit ${project.title}`}
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500"
                            >
                                <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
                            </a>
                        ) : null}
                    </div>
                </div>
            </article>
        </motion.div>
        </div>
    );
};

// ===== Modal detail project =====
const ProjectModal = ({ project, onClose }: { project: ProjectType; onClose: () => void }) => {
    const closeRef = useRef<HTMLButtonElement>(null);
    const isGithub = project.link?.includes("github");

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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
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
                    className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85"
                >
                    <X size={20} aria-hidden="true" />
                </button>

                {/* Foto + isi berada di satu area gulir: foto tampil utuh (tidak terpotong),
                    lalu ikut naik saat digulir sehingga teks mendapat ruang penuh */}
                <div className="overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                    <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                    <img src={project.image} alt={project.title} className="relative h-full w-full object-contain" />
                </div>

                <div className="p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.subtitle} <span aria-hidden="true">·</span> {project.date}
                    </p>
                    <h2 id="project-modal-title" className="mt-1 font-poppins text-2xl font-bold sm:text-3xl">{project.title}</h2>

                    <h3 className="mt-6 font-semibold">Overview</h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-300 sm:text-base">{project.description}</p>
                    {project.extraLink && (
                        <a
                            href={project.extraLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                        >
                            <SiInstagram size={16} aria-hidden="true" />
                            {project.extraLink.label}
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    )}

                    {/* Bagian tambahan (case study): judul + paragraf dan/atau poin */}
                    {project.sections?.map((section) => (
                        <div key={section.heading}>
                            <h3 className="mt-6 font-semibold">{section.heading}</h3>
                            {section.text && <p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">{section.text}</p>}
                            {section.points && (
                                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-300 marker:text-blue-400 sm:text-base">
                                    {section.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}

                    <h3 className="mt-6 font-semibold">Tech Stack</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                            <li key={tool} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-200 sm:text-sm">{tool}</li>
                        ))}
                    </ul>
                </div>
                </div>

                {/* Tombol bawah: aplikasi = App Store + Google Play; project biasa = GitHub / website; kode milik klien = tanpa tombol */}
                {project.stores ? (
                    <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-white/10 p-6">
                        <a
                            href={project.stores.appStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 font-semibold text-white transition-colors hover:bg-blue-500"
                        >
                            <SiApple size={18} aria-hidden="true" />
                            App Store
                        </a>
                        <a
                            href={project.stores.playStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 font-semibold text-white transition-colors hover:bg-blue-500"
                        >
                            <SiGoogleplay size={16} aria-hidden="true" />
                            Google Play
                        </a>
                    </div>
                ) : project.link ? (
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
                ) : null}
            </motion.div>
        </motion.div>
    );
};

// Jumlah kartu yang tampil di awal (2 baris) dan tambahan tiap klik "Load more" (1 baris)
const INITIAL_VISIBLE = 6;
const LOAD_STEP = 3;

// Project di luar 6 kartu pertama, dikelompokkan per 3 (satu kelompok = satu kali klik "Load more")
const firstProjects = projects.slice(0, INITIAL_VISIBLE);
const extraBatches = Array.from({ length: Math.ceil(Math.max(projects.length - INITIAL_VISIBLE, 0) / LOAD_STEP) }, (_, b) =>
    projects.slice(INITIAL_VISIBLE + b * LOAD_STEP, INITIAL_VISIBLE + (b + 1) * LOAD_STEP)
);

const Project = () => {
    const columns = useColumns();
    const reduceMotion = useReducedMotion();
    const [modalData, setModalData] = useState<ProjectType | null>(null);
    const closeModal = useCallback(() => setModalData(null), []);

    // ===== Load more / Show less =====
    // Tombol hanya muncul kalau project lebih dari 6.
    // "Load more" membuka 1 kelompok (3 kartu); setelah semua terbuka, tombol berubah jadi "Show less" (kembali ke 6 kartu).
    // Kelompok dibuka/ditutup dengan tinggi yang bergeser halus (bukan muncul/hilang mendadak), lalu layar ikut digeser pelan.
    const [openBatches, setOpenBatches] = useState(0);
    const hasMore = openBatches < extraBatches.length;
    const batchRefs = useRef<(HTMLDivElement | null)[]>([]);
    const sectionRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLDivElement>(null);
    const scrollBehavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    // Matikan sementara "scroll anchoring" bawaan browser, supaya tidak melawan geseran layar kita saat tinggi halaman berubah
    const pauseScrollAnchoring = () => {
        const root = document.documentElement;
        root.style.overflowAnchor = "none";
        window.setTimeout(() => {
            root.style.overflowAnchor = "";
        }, 800);
    };

    const loadMore = () => {
        const batch = batchRefs.current[openBatches];
        pauseScrollAnchoring();
        setOpenBatches((count) => count + 1);
        if (!batch) return;
        // Posisi & tinggi baris baru (diukur dari isinya, karena kelompoknya masih tertutup saat tombol diklik)
        const top = batch.getBoundingClientRect().top + window.scrollY;
        const height = (batch.firstElementChild?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
        // Bawah tombol setelah baris baru terbuka (tombol ikut turun setinggi baris baru)
        const toggleBottom = (toggleRef.current?.getBoundingClientRect().bottom ?? 0) + window.scrollY + height;
        // Layar berisi kartu project + tombol: bawah tombol pas di bawah layar (sisa 24px), baris sebelumnya tetap terlihat di atasnya.
        // Kalau baris baru lebih tinggi dari layar (HP: 3 kartu bertumpuk), cukup kartu pertamanya tepat di bawah navbar.
        const alignBottom = toggleBottom - window.innerHeight + 24;
        const alignTop = top - 76;
        window.scrollTo({ top: Math.min(alignBottom, alignTop), behavior: scrollBehavior });
    };

    const showLess = () => {
        pauseScrollAnchoring();
        setOpenBatches(0);
        // Kembali ke awal section Projects (judul terlihat lagi), seperti baru masuk section ini
        const section = sectionRef.current;
        if (section) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY, behavior: scrollBehavior });
    };

    return (
        <section ref={sectionRef} id="projects" className="bg-grain-blue pt-24 text-white">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* HEADER: masuk & keluar dari kiri; garis bawah sepanjang teks judul */}
                <ScrollReveal from="left" className="mb-12">
                    <div className="w-fit">
                        <h2 className="mb-2 font-poppins text-4xl font-bold text-white">Projects</h2>
                        <div className="h-0.5 w-full rounded-full bg-blue-300"></div>
                    </div>
                    <p className="mt-3 font-mono text-sm italic text-blue-100/70">// My recent works...</p>
                </ScrollReveal>

                {/* GRID KARTU: 3 per baris di desktop, 2 di tablet, 1 di HP. Baris terakhir yang tidak penuh diletakkan di tengah */}
                <div id="project-grid">
                    <div className="flex flex-wrap justify-center gap-6">
                        {firstProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                column={index % columns}
                                onOpen={() => setModalData(project)}
                            />
                        ))}
                    </div>

                    {/* KELOMPOK TAMBAHAN (3 kartu per klik). Tertutup = tinggi 0, terbuka = tinggi penuh, berpindah halus 0,5 detik.
                        overflow-clip-margin memberi ruang 40px untuk bayangan kartu saat terbuka */}
                    {extraBatches.map((batch, b) => {
                        const open = b < openBatches;
                        return (
                            <div
                                key={b}
                                ref={(el) => {
                                    batchRefs.current[b] = el;
                                }}
                                inert={!open}
                                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                            >
                                <div className={`min-h-0 overflow-clip ${open ? "[overflow-clip-margin:40px]" : ""}`}>
                                    <div className="flex flex-wrap justify-center gap-6 pt-6">
                                        {batch.map((project, index) => (
                                            <ProjectCard
                                                key={project.id}
                                                project={project}
                                                column={index % columns}
                                                onOpen={() => setModalData(project)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* TOMBOL LOAD MORE / SHOW LESS: diapit garis tipis yang memudar ke samping */}
                {extraBatches.length > 0 && (
                    <div ref={toggleRef} className="mt-12 flex items-center gap-4">
                        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
                        <button
                            type="button"
                            onClick={hasMore ? loadMore : showLess}
                            aria-controls="project-grid"
                            className="group/toggle inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full border border-white/20 bg-white/5 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-gray-900"
                        >
                            {hasMore ? "Load more" : "Show less"}
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">
                                {hasMore ? (
                                    <ChevronDown size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/toggle:translate-y-0.5" />
                                ) : (
                                    <ChevronUp size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/toggle:-translate-y-0.5" />
                                )}
                            </span>
                        </button>
                        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
                    </div>
                )}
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