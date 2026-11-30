import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { quotes, toolGroups, toolsData } from "../data/index";
import ScrollReveal from "./ScrollReveal";
import Marquee from "./Marquee";

type Filter = "All" | (typeof toolGroups)[number];
const FILTERS: Filter[] = ["All", ...toolGroups];
const EASE = [0.22, 1, 0.36, 1] as const;

const toolsIn = (filter: Filter) => (filter === "All" ? toolsData : toolsData.filter((tool) => tool.groups.includes(filter)));

// Pergantian tab: semua kotak lama memudar bersamaan (cepat), lalu kotak baru muncul berurutan.
// Cara ini tetap rapi walau tab diklik cepat berkali-kali (tidak ada kotak yang "tersangkut" tidak terlihat).
// Kecepatan: staggerChildren = jeda antar kotak, duration = lama tiap kotak muncul (makin besar = makin pelan)
const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
    exit: { opacity: 0, scale: 0.97, transition: { duration: 0.25, ease: "easeIn" } },
};
const tileVariants: Variants = {
    hidden: { opacity: 0, scale: 0.85, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const Tools = () => {
    const reduceMotion = useReducedMotion();
    const [active, setActive] = useState<Filter>("All");
    const shownTools = toolsIn(active);

    // ===== Tinggi area kotak ikut berubah halus saat jumlah kotak berubah (konten di bawahnya tidak meloncat) =====
    const gridWrapRef = useRef<HTMLDivElement>(null);
    const [gridHeight, setGridHeight] = useState<number | "auto">("auto");
    useEffect(() => {
        const wrap = gridWrapRef.current;
        if (!wrap) return;
        const observer = new ResizeObserver(() => setGridHeight(wrap.offsetHeight + 24)); // +24 = padding pembungkus (ruang untuk efek hover)
        observer.observe(wrap);
        return () => observer.disconnect();
    }, []);

    // Kotak muncul saat area kotak masuk layar, dan disembunyikan lagi saat keluar (diputar ulang waktu kembali)
    const panelRef = useRef<HTMLDivElement>(null);
    const inView = useInView(panelRef, { amount: 0.15, margin: "-8% 0px -8% 0px" });
    const visible = inView || reduceMotion;

    // ===== Tab di HP (tidak muat satu layar) =====
    // 1) Garis progres di bawah tab: menunjukkan bagian tab yang sedang terlihat, jadi pengunjung tahu masih ada tab lain.
    // 2) Tab yang diklik otomatis digeser ke tengah, jadi tab di kiri & kanannya ikut terlihat tanpa perlu digeser manual.
    const tablistRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [tabScroll, setTabScroll] = useState({ overflow: false, left: 0, width: 100 });
    const updateTabScroll = () => {
        const list = tablistRef.current;
        if (!list) return;
        setTabScroll({
            overflow: list.scrollWidth > list.clientWidth + 1,
            left: (list.scrollLeft / list.scrollWidth) * 100,
            width: (list.clientWidth / list.scrollWidth) * 100,
        });
    };
    useEffect(() => {
        const list = tablistRef.current;
        if (!list) return;
        const observer = new ResizeObserver(updateTabScroll);
        observer.observe(list);
        return () => observer.disconnect();
    }, []);

    const selectTab = (index: number, focus = false) => {
        setActive(FILTERS[index]);
        const list = tablistRef.current;
        const tab = tabRefs.current[index];
        if (!list || !tab) return;
        list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
        if (focus) tab.focus({ preventScroll: true });
    };

    // Navigasi tab pakai tombol panah kiri/kanan (keyboard)
    const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        selectTab((index + (e.key === "ArrowRight" ? 1 : -1) + FILTERS.length) % FILTERS.length, true);
    };

    return (
        <section id="tools" className="bg-grain-dark pt-24 text-white">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* HEADER: masuk & keluar dari kiri; garis bawah sepanjang teks judul */}
                <ScrollReveal from="left" className="mb-10">
                    <div className="w-fit">
                        <h2 className="mb-2 font-poppins text-4xl font-bold text-white">Tools & Tech Stack</h2>
                        <div className="h-0.5 w-full rounded-full bg-blue-500"></div>
                    </div>
                    <p className="mt-3 font-mono text-sm italic text-gray-400">// Things that I use...</p>
                </ScrollReveal>

                {/* TAB FILTER: penanda biru bergeser halus ke tab yang dipilih */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.5 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="mb-6 flex flex-wrap items-center justify-between gap-4"
                >
                    {/* Wadah tab: bingkai bulat + garis progres di dalamnya (garis tidak ikut tergeser bersama tab) */}
                    <div className="relative min-w-0 max-w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
                        <div
                            ref={tablistRef}
                            role="tablist"
                            aria-label="Filter tech stack"
                            onScroll={updateTabScroll}
                            className={`relative flex max-w-full gap-1 overflow-x-auto p-1 [scrollbar-width:none] ${tabScroll.overflow ? "pb-2.5" : ""}`}
                        >
                            {FILTERS.map((filter, index) => {
                                const selected = filter === active;
                                return (
                                    <button
                                        key={filter}
                                        ref={(el) => {
                                            tabRefs.current[index] = el;
                                        }}
                                        type="button"
                                        role="tab"
                                        id={`tools-tab-${filter}`}
                                        aria-selected={selected}
                                        aria-controls="tools-panel"
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => selectTab(index)}
                                        onKeyDown={(e) => onTabKeyDown(e, index)}
                                        className={`relative min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${selected ? "text-white" : "text-gray-300 hover:text-white"}`}
                                    >
                                        {selected && (
                                            <motion.span
                                                layoutId="tools-tab-pill"
                                                className="absolute inset-0 rounded-full bg-blue-600"
                                                transition={reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0.2, duration: 0.5 }}
                                            />
                                        )}
                                        <span className="relative flex items-center gap-2">
                                            {filter}
                                            <span className={`text-xs tabular-nums ${selected ? "text-blue-100" : "text-gray-500"}`}>{toolsIn(filter).length}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Garis progres posisi tab di tepi bawah bingkai (hanya muncul kalau tab tidak muat satu layar, biasanya di HP) */}
                        {tabScroll.overflow && (
                            <div className="pointer-events-none absolute inset-x-6 bottom-1 h-0.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                                <div
                                    className="h-full rounded-full bg-blue-400"
                                    style={{ width: `${tabScroll.width}%`, marginLeft: `${tabScroll.left}%` }}
                                />
                            </div>
                        )}
                    </div>

                    <p className="flex items-center gap-2 text-xs font-medium text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                        Daily use
                    </p>
                </motion.div>

                {/* AREA KOTAK: tingginya bergeser halus mengikuti jumlah kotak */}
                <motion.div
                    ref={panelRef}
                    id="tools-panel"
                    role="tabpanel"
                    aria-labelledby={`tools-tab-${active}`}
                    animate={{ height: gridHeight }}
                    transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
                    className="-m-3 overflow-hidden p-3"
                >
                    <div ref={gridWrapRef}>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.ul
                                key={active}
                                variants={gridVariants}
                                initial={reduceMotion ? false : "hidden"}
                                animate={visible ? "show" : "hidden"}
                                exit="exit"
                                className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6 lg:grid-cols-8"
                            >
                                {shownTools.map((tool) => (
                                    <motion.li key={tool.name} variants={tileVariants}>
                                        <div
                                            title={tool.category}
                                            style={{ "--glow": tool.glow } as CSSProperties}
                                            // Hover: kotak terangkat, garis tepi & cahaya di luar kotak berwarna brand tool tersebut
                                            className="group relative flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[color:var(--glow)] hover:shadow-[0_0_28px_-6px_var(--glow)]"
                                        >
                                            {tool.isFavorite && (
                                                <>
                                                    <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                                                    <span className="sr-only">(daily use)</span>
                                                </>
                                            )}
                                            <tool.icon
                                                aria-hidden="true"
                                                className={`text-3xl transition-transform duration-300 group-hover:scale-110 sm:text-4xl ${tool.color}`}
                                            />
                                            <span className="text-xs font-semibold leading-tight text-gray-100 sm:text-sm">{tool.name}</span>
                                        </div>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            {/* PITA QUOTE: selebar layar, menempel langsung ke section berikutnya */}
            <div className="mt-12">
                <Marquee items={quotes.v4} duration={45} />
            </div>
        </section>
    );
};

export default Tools;