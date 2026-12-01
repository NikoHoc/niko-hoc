import { useEffect, useRef, useState, type RefObject } from "react";
import { Briefcase, GraduationCap, MapPin, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { journey, quotes } from "../data/index";
import ScrollReveal from "./ScrollReveal";
import Marquee from "./Marquee";

type JourneyItem = (typeof journey)[number];

// Pilihan warna kartu
const palette = {
    navy: { card: "bg-[#0b1426] text-white border-white/10", muted: "text-gray-300", accent: "text-blue-400", marker: "marker:text-blue-400", icon: "bg-white/10 text-blue-300" },
    white: { card: "bg-white text-gray-900 border-gray-200", muted: "text-gray-600", accent: "text-blue-600", marker: "marker:text-blue-600", icon: "bg-blue-50 text-blue-600" },
    blue: { card: "bg-blue-700 text-white border-white/10", muted: "text-blue-100", accent: "text-white", marker: "marker:text-white", icon: "bg-white/15 text-white" },
    charcoal: { card: "bg-[#16171b] text-white border-white/10", muted: "text-gray-300", accent: "text-blue-400", marker: "marker:text-blue-400", icon: "bg-white/10 text-blue-300" },
};

// Urutan warna kartu dari atas ke bawah, supaya kartu yang bertumpuk selalu kontras dengan tetangganya.
// Software Engineer, Kawitan, JS Diecast, Bangkit, PCU, Kosayu. Kartu tambahan mengulang dari awal.
// Logo berlatar putih (Kawitan, Bangkit, PCU) sengaja tidak ditaruh di kartu putih supaya tepinya tetap terlihat.
const themes = [palette.navy, palette.blue, palette.charcoal, palette.blue, palette.navy, palette.white];

// true di layar >= 768px (dipakai untuk jarak tumpukan: HP lebih rapat)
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

// Posisi "menempel" kartu. Kalau kartu lebih tinggi dari layar (sering di HP),
// kartu dibiarkan naik dulu sampai bagian bawahnya terlihat, baru menempel.
// Jadi isi kartu (termasuk tombol carousel) tidak pernah tertutup sebelum sempat dilihat.
const useStickyTop = (ref: RefObject<HTMLDivElement | null>, baseTop: number) => {
    const [top, setTop] = useState(baseTop);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const update = () => setTop(Math.min(baseTop, window.innerHeight - el.offsetHeight - 16));
        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", update);
        };
    }, [ref, baseTop]);
    return top;
};

// ===== Carousel foto: panah kiri/kanan di dalam foto, indikator titik di tengah bawah =====
// Bingkai mengikuti rasio foto: foto landscape tampil pas penuh (tanpa sisa),
// foto portrait / logo kotak tetap utuh dengan latar buram di sekitarnya.
const PhotoCarousel = ({ photos, label }: { photos: string[]; label: string }) => {
    const [index, setIndex] = useState(0);
    const [ratios, setRatios] = useState<Record<number, number>>({});
    const go = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);

    const ratio = ratios[index] ?? 3 / 2; // sebelum foto selesai dimuat, anggap 3:2
    const isLandscape = ratio >= 1.25 && ratio <= 1.9;
    const frameRatio = isLandscape ? ratio : ratio > 1.9 ? 16 / 9 : 4 / 3;

    return (
        <div
            className="relative w-full overflow-hidden rounded-2xl bg-neutral-900 transition-[aspect-ratio] duration-300"
            style={{ aspectRatio: frameRatio }}
        >
            <AnimatePresence initial={false}>
                <motion.div
                    key={index}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {/* latar buram: terlihat untuk foto portrait / logo, tertutup penuh oleh foto landscape */}
                    <img src={photos[index]} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                    <img
                        src={photos[index]}
                        alt={`${label}, foto ${index + 1} dari ${photos.length}`}
                        loading="lazy"
                        onLoad={(e) => {
                            const img = e.currentTarget;
                            const r = img.naturalWidth / img.naturalHeight;
                            setRatios((prev) => (prev[index] === r ? prev : { ...prev, [index]: r }));
                        }}
                        // selalu utuh (tidak pernah dipotong); bingkai sudah mengikuti rasio foto jadi landscape tetap pas penuh
                        className="relative h-full w-full object-contain"
                    />
                </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label="Foto sebelumnya"
                        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                    >
                        <ChevronLeft size={22} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label="Foto berikutnya"
                        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                    >
                        <ChevronRight size={22} aria-hidden="true" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-black/55 px-1.5">
                        {photos.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={`Lihat foto ${i + 1}`}
                                aria-current={i === index}
                                className="p-1.5"
                            >
                                <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`} />
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

// ===== Animasi isi kartu: muncul berurutan saat kartu masuk layar, hilang lagi saat kartu keluar layar =====
const cardIn: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.1, delayChildren: 0.15 } },
};
const itemUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};
const listStagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
// Foto: "dibuka" dari kanan ke kiri
const photoIn: Variants = {
    hidden: { opacity: 0, clipPath: "inset(0% 0% 0% 100% round 16px)" },
    show: { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

// ===== Satu kartu perjalanan =====
type CardProps = {
    item: JourneyItem;
    index: number;
    total: number;
    progress: MotionValue<number>;
    containerRef: RefObject<HTMLDivElement | null>;
    stacked: boolean;
    isDesktop: boolean;
};

const JourneyCard = ({ item, index, total, progress, containerRef, stacked, isDesktop }: CardProps) => {
    const reduceMotion = useReducedMotion();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const theme = themes[index % themes.length];
    const [role, company] = item.title.split(",").map((s) => s.trim());
    const isSchool = /school|university|graduate|student/i.test(item.title);
    const hasPhotos = item.photos.length > 0;

    // Kartu menempel tepat di bawah navbar; tiap kartu berikutnya sedikit lebih bawah supaya tepi kartu sebelumnya mengintip
    const baseTop = isDesktop ? 96 + index * 24 : 76 + index * 12;
    const stickyTop = useStickyTop(wrapperRef, baseTop);

    // ===== Pergantian kartu lebih pelan, tapi jarak antar kartu tetap rapat =====
    // 1) Di bawah setiap kartu ada jarak scroll tambahan (SLOW x tinggi layar) supaya butuh scroll lebih jauh per kartu.
    // 2) Jarak tambahan itu "disembunyikan": kartu digambar lebih dekat ke kartu sebelumnya,
    //    lalu bergerak naik lebih lambat dari scroll sampai akhirnya menempel.
    const SLOW = isDesktop ? 0.3 : 0.25; // makin besar = pergantian makin pelan
    const GAP = 24; // jarak antar kartu yang terlihat (px)
    const sentinelRef = useRef<HTMLDivElement>(null); // penanda posisi asli kartu (tidak ikut menempel)
    const [viewportH, setViewportH] = useState(() => window.innerHeight);
    useEffect(() => {
        const onResize = () => setViewportH(window.innerHeight);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    const extra = Math.round(viewportH * SLOW);
    const isLast = index === total - 1;

    // Nilai terbaru disimpan di ref supaya bisa dibaca saat scroll tanpa membuat ulang animasi.
    // "start" = titik progress tumpukan saat kartu ini mulai menempel.
    const geometry = useRef({ viewportH, stickyTop, extra, start: index / total });
    useEffect(() => {
        const measure = () => {
            const container = containerRef.current;
            const sentinel = sentinelRef.current;
            let start = index / total;
            if (container && sentinel) {
                const containerTop = container.getBoundingClientRect().top + window.scrollY;
                const cardTop = sentinel.getBoundingClientRect().top + window.scrollY;
                const span = container.offsetHeight - window.innerHeight;
                if (span > 0) start = Math.min(Math.max((cardTop - stickyTop - containerTop) / span, 0), 1);
            }
            geometry.current = { viewportH, stickyTop, extra, start };
        };
        measure();
        const observer = new ResizeObserver(measure);
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [viewportH, stickyTop, extra, index, total, containerRef]);

    // Kartu yang sudah tertumpuk mengecil sedikit, baru dimulai SETELAH kartu ini menempel (efek kedalaman)
    const targetScale = 1 - (total - 1 - index) * 0.05;
    const scale = useTransform(progress, (p) => {
        const start = geometry.current.start;
        if (p <= start || start >= 1) return 1;
        return 1 + (targetScale - 1) * Math.min((p - start) / (1 - start), 1);
    });

    // Ruang scroll setelah kartu terakhir: cukup supaya tumpukan sempat lengkap, tidak lebih.
    // Dihitung dari kartu yang paling "panjang ke bawah" saat menempel dibanding kartu terakhir.
    const [endSpace, setEndSpace] = useState(0);
    useEffect(() => {
        if (!isLast || !stacked) return;
        const calc = () => {
            const container = containerRef.current;
            const self = wrapperRef.current;
            if (!container || !self) return;
            const wrappers = Array.from(container.children).filter(
                (el): el is HTMLElement => el instanceof HTMLElement && el.classList.contains("sticky")
            );
            const bottomWhenStuck = (el: HTMLElement) => parseFloat(getComputedStyle(el).top) + el.offsetHeight;
            const need = Math.max(...wrappers.map(bottomWhenStuck)) - bottomWhenStuck(self);
            const next = Math.max(0, Math.ceil(need)) + 24;
            setEndSpace((prev) => (prev === next ? prev : next));
        };
        calc();
        const observer = new ResizeObserver(calc);
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [isLast, stacked, containerRef, stickyTop]);

    const { scrollYProgress: approach } = useScroll({ target: sentinelRef, offset: ["start end", "start start"] });
    const lag = useTransform(approach, (p) => {
        if (index === 0) return 0; // kartu pertama tidak perlu digeser
        const g = geometry.current;
        const distance = g.viewportH * (1 - p) - g.stickyTop; // jarak kartu ke posisi menempelnya
        const range = g.viewportH - g.stickyTop;
        return -g.extra * Math.min(Math.max(distance / range, 0), 1);
    });

    return (
        <>
            <div ref={sentinelRef} aria-hidden="true" />
            <motion.div
                ref={wrapperRef}
                className={stacked ? "sticky" : ""}
                style={stacked ? { top: stickyTop, y: lag } : undefined}
            >
            <motion.article
                style={stacked ? { scale } : undefined}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ amount: 0.25 }}
                variants={cardIn}
                // will-change-transform: kartu digambar sekali jadi "lapisan" sendiri, lalu digeser/dikecilkan oleh GPU (tidak digambar ulang tiap scroll)
                className={`relative w-full origin-top overflow-hidden rounded-3xl border p-6 will-change-transform shadow-[0_-12px_40px_rgba(0,0,0,0.12)] sm:p-8 md:p-10 ${theme.card} ${hasPhotos ? "md:grid md:grid-cols-2 md:items-center md:gap-10" : ""}`}
            >
                {/* KIRI: deskripsi */}
                <div className="flex flex-col">
                    <motion.div variants={itemUp} className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium ${theme.muted}`}>
                        <span className={`flex items-center gap-2 font-semibold ${theme.accent}`}>
                            <Calendar size={15} aria-hidden="true" />
                            {item.yearRange}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <MapPin size={15} aria-hidden="true" />
                            {item.location}
                        </span>
                    </motion.div>

                    <motion.div variants={itemUp} className="mt-6 flex items-start gap-4">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${theme.icon}`}>
                            {isSchool ? <GraduationCap size={22} aria-hidden="true" /> : <Briefcase size={22} aria-hidden="true" />}
                        </span>
                        <div>
                            <h3 className="font-poppins text-2xl font-bold leading-tight md:text-3xl">{role}</h3>
                            {company && <p className={`mt-1 text-base font-semibold md:text-lg ${theme.muted}`}>{company}</p>}
                        </div>
                    </motion.div>

                    <motion.ul variants={listStagger} className={`mt-6 list-outside list-disc space-y-2 pl-5 text-sm leading-relaxed md:text-base ${theme.marker} ${hasPhotos ? "" : "max-w-3xl"}`}>
                        {item.description.map((desc, i) => (
                            <motion.li key={i} variants={itemUp} className="pl-1">{desc}</motion.li>
                        ))}
                    </motion.ul>
                </div>

                {/* KANAN: carousel foto (kalau ada) */}
                {hasPhotos && (
                    <motion.div variants={photoIn} className="mt-6 md:mt-0">
                        <PhotoCarousel photos={item.photos} label={company ?? role} />
                    </motion.div>
                )}
            </motion.article>
            </motion.div>
            {/* Jarak scroll di bawah kartu. Sengaja div terpisah, BUKAN margin kartu:
                margin pada elemen sticky ikut dihitung browser dan mendorong kartu-kartu atas keluar layar di akhir tumpukan.
                Kartu terakhir cukup diberi endSpace supaya tumpukan sempat lengkap. */}
            <div aria-hidden="true" style={{ height: stacked ? (isLast ? endSpace : GAP + extra) : isLast ? 0 : GAP }} />
        </>
    );
};

const Journey = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isDesktop = useIsDesktop();
    const reduceMotion = useReducedMotion();

    // 0 = awal tumpukan kartu masuk layar, 1 = kartu terakhir selesai
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

    return (
        <section id="journey" className="bg-grain pt-24 text-gray-900">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">

                {/* HEADER: masuk & keluar dari kiri; garis bawah sepanjang teks judul */}
                <ScrollReveal from="left" className="mb-12">
                    <div className="w-fit">
                        <h2 className="font-poppins font-bold text-4xl text-gray-900 mb-2">Journey</h2>
                        <div className="h-0.5 w-full bg-blue-600 rounded-full"></div>
                    </div>
                    <p className="text-sm mt-3 italic text-gray-600 font-mono">// My journey so far...</p>
                </ScrollReveal>

                {/* TUMPUKAN KARTU: kartu menempel lalu ditumpuk kartu berikutnya saat di-scroll (HP & desktop).
                    Jarak antar kartu diatur di masing-masing kartu (GAP), bukan di sini. */}
                <div ref={containerRef} className="relative flex flex-col">
                    {journey.map((item, index) => (
                        <JourneyCard
                            key={item.id}
                            item={item}
                            index={index}
                            total={journey.length}
                            progress={scrollYProgress}
                            containerRef={containerRef}
                            stacked={!reduceMotion}
                            isDesktop={isDesktop}
                        />
                    ))}
                </div>
            </div>

            {/* PITA QUOTE: selebar layar, menempel langsung ke section berikutnya */}
            <div className="mt-12">
                <Marquee items={quotes.v3} duration={45} />
            </div>
        </section>
    );
};

export default Journey;