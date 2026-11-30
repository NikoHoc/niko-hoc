import { useEffect, useRef } from "react";
import { User, MapPin, Target, Code2, Users, TrendingUp, ArrowRight, type LucideIcon } from "lucide-react";
import { motion, useAnimate, useInView, useReducedMotion, type Variants } from "framer-motion";
import { personal, quotes } from "../data/index";
import niko from "../assets/niko-4.jpeg";
import ScrollReveal from "./ScrollReveal";
import Marquee from "./Marquee";

// Ikon untuk tiap minat (urutannya mengikuti personal.interests)
const interestIcons: LucideIcon[] = [Code2, Users, TrendingUp];

// ===== Animasi tiap elemen di dalam kartu (berurutan saat kartu masuk layar) =====
// Wadah: memunculkan anak-anaknya satu per satu
const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
// Foto: "dibuka" dari bawah ke atas
const photoReveal: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
// Baris teks: geser masuk dari kiri / kanan
const fromLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const fromRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
// Kotak ikon: "pop" kecil
const iconPop: Variants = {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 18 } },
};
// Kartu interest: naik satu per satu (urutan dari kiri ke kanan)
const interestCard: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut", delay: 0.15 + index * 0.12, delayChildren: 0.3 + index * 0.12 },
    }),
};

const About = () => {
    const reduceMotion = useReducedMotion();
    // Animasi diputar ulang setiap kali kartu masuk layar; mati kalau pengunjung memilih "kurangi gerakan"
    const inView = {
        initial: reduceMotion ? false : ("hidden" as const),
        whileInView: "show",
        viewport: { amount: 0.3 },
    };

    // ===== Kilau di kartu Who am I: menyapu kiri ke kanan otomatis tiap beberapa detik =====
    // Hanya berjalan selama kartu terlihat di layar (berhenti saat di-scroll lewat, hemat baterai)
    const whoRef = useRef<HTMLDivElement>(null);
    const whoVisible = useInView(whoRef, { amount: 0.3 });
    const [shineRef, animateShine] = useAnimate<HTMLSpanElement>();
    useEffect(() => {
        if (!whoVisible || reduceMotion || !shineRef.current) return;
        const controls = animateShine(
            shineRef.current,
            { x: ["-120%", "260%"] },
            { duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }
        );
        return () => controls.stop();
    }, [whoVisible, reduceMotion, animateShine, shineRef]);

    return (
        <section id="about" className="relative bg-grain-dark pt-24 overflow-hidden">
            {/* Sambungan dari hero: warna polos yang perlahan memudar, supaya tekstur & cahaya biru muncul bertahap (tidak terpotong) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#121316] to-transparent" aria-hidden="true" />

            <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">

                {/* HEADER: masuk & keluar dari kiri */}
                <ScrollReveal from="left" className="mb-10">
                    {/* garis bawah sepanjang teks judul */}
                    <div className="w-fit">
                        <h2 className="font-poppins font-bold text-4xl text-white mb-2">About Me</h2>
                        <div className="h-0.5 w-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] rounded-full"></div>
                    </div>
                    <p className="text-sm mt-3 italic text-gray-400 font-mono">// Get to know me better...</p>
                </ScrollReveal>

                {/* Urutan di HP: status -> profil -> Who am I -> Interests.
                    Desktop (lg): profil di kolom kiri (3 baris), status/Who am I/Interests di kolom kanan. */}
                <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto]">

                    {/* STATUS + tombol Let's talk (menuju section Contact) */}
                    <ScrollReveal from="right" className="lg:col-span-8 lg:col-start-5 lg:row-start-1">
                        <motion.div
                            {...inView}
                            variants={fromRight}
                            className="flex flex-col gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-emerald-300 sm:flex-row sm:items-center sm:justify-between sm:py-3 sm:pl-5 sm:pr-3"
                        >
                            <p className="flex items-center gap-3 text-sm sm:text-base">
                                {/* Titik status "hidup": inti hijau bercahaya + lingkaran cahaya yang membesar-mengecil pelan (bernapas) */}
                                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-breathe motion-reduce:animate-none" />
                                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                                </span>
                                {/* HP: versi pendek (1 baris), layar lebih besar: versi lengkap */}
                                <span className="sm:hidden">{personal.currentlyShort}</span>
                                <span className="hidden sm:inline">{personal.currently}</span>
                            </p>
                            {/* Awalnya outline; saat hover, warna putih "mengisi" dari kiri ke kanan */}
                            <a
                                href="#contact"
                                className="group relative isolate inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:border-white hover:text-black focus-visible:text-black sm:w-auto"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                                />
                                Let's talk
                                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                        </motion.div>
                    </ScrollReveal>

                    {/* KARTU PROFIL (foto portrait), masuk & keluar dari kiri */}
                    <ScrollReveal from="left" className="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:row-span-3">
                        <motion.article
                            {...inView}
                            variants={stagger}
                            className="h-full rounded-3xl border border-white/10 bg-neutral-900/60 p-5 sm:p-6 flex flex-col gap-6"
                        >
                            <motion.div
                                variants={photoReveal}
                                className="mx-auto w-full max-w-sm lg:max-w-none aspect-[4/5] overflow-hidden rounded-2xl"
                            >
                                <img
                                    src={niko}
                                    alt={`Foto ${personal.name}`}
                                    width={1280}
                                    height={960}
                                    loading="lazy"
                                    className="h-full w-full object-cover object-[80%_center] transition-transform duration-500 hover:scale-105"
                                />
                            </motion.div>
                            <motion.ul variants={stagger} className="flex flex-col gap-4">
                                <motion.li variants={fromLeft} className="flex items-center gap-4">
                                    <motion.span variants={iconPop} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                        <User size={20} aria-hidden="true" />
                                    </motion.span>
                                    <span className="font-semibold text-white md:text-lg">{personal.name}</span>
                                </motion.li>
                                <motion.li variants={fromLeft} className="flex items-center gap-4">
                                    <motion.span variants={iconPop} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                        <MapPin size={20} aria-hidden="true" />
                                    </motion.span>
                                    <span className="text-gray-300">{personal.location}</span>
                                </motion.li>
                                <motion.li variants={fromLeft} className="flex items-center gap-4">
                                    <motion.span variants={iconPop} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                        <Target size={20} aria-hidden="true" />
                                    </motion.span>
                                    <span className="text-gray-300">{personal.briefDescription}</span>
                                </motion.li>
                            </motion.ul>
                        </motion.article>
                    </ScrollReveal>

                    {/* WHO AM I: judul & teks di dalam kartu, dengan kilau kiri ke kanan */}
                    <ScrollReveal from="right" className="lg:col-span-8 lg:col-start-5 lg:row-start-2">
                        <motion.div
                            ref={whoRef}
                            {...inView}
                            variants={stagger}
                            className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 via-neutral-900/60 to-neutral-900/60 p-6 sm:p-8 flex flex-col justify-center gap-4"
                        >
                            <motion.span
                                ref={shineRef}
                                aria-hidden="true"
                                style={{ x: "-120%", skewX: -12 }}
                                className="pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-[linear-gradient(105deg,transparent_0%,rgba(147,197,253,0.10)_40%,rgba(255,255,255,0.16)_50%,rgba(147,197,253,0.10)_60%,transparent_100%)]"
                            />
                            <motion.h3 variants={fromRight} className="relative text-base font-semibold text-blue-400">Who am I?</motion.h3>
                            <motion.p variants={fromRight} className="relative text-lg leading-relaxed font-medium text-gray-100">
                                {personal.description}
                            </motion.p>
                        </motion.div>
                    </ScrollReveal>

                    {/* MY INTERESTS: judul diapit garis, lalu 3 kartu (ikon besar samar di pojok) */}
                    <div className="lg:col-span-8 lg:col-start-5 lg:row-start-3">
                        <ScrollReveal from="bottom">
                            <div className="mb-5 flex items-center gap-4">
                                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" aria-hidden="true" />
                                <h3 className="text-base font-semibold text-blue-400">My Interests</h3>
                                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" aria-hidden="true" />
                            </div>
                        </ScrollReveal>
                        <div className="grid gap-4 sm:grid-cols-3">
                            {personal.interests.map((interest, index) => {
                                const Icon = interestIcons[index % interestIcons.length];
                                return (
                                    <ScrollReveal key={interest.title} from="bottom">
                                        <motion.div
                                            {...inView}
                                            custom={index}
                                            variants={interestCard}
                                            className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 p-5 transition-colors hover:border-blue-500/50 sm:min-h-[190px] sm:pb-7"
                                        >
                                            <motion.span variants={iconPop} className="pointer-events-none absolute -right-3 -bottom-3 sm:-right-4 sm:-bottom-4" aria-hidden="true">
                                                <Icon
                                                    size={112}
                                                    strokeWidth={1.5}
                                                    className="h-20 w-20 text-blue-400/10 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:text-blue-400/25 sm:h-28 sm:w-28"
                                                />
                                            </motion.span>
                                            <h4 className="relative mb-2 text-lg font-semibold text-white">{interest.title}</h4>
                                            <p className="relative max-w-[30ch] text-sm leading-relaxed text-gray-400">{interest.text}</p>
                                        </motion.div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* PITA QUOTE: satu baris, selebar layar, menempel langsung ke section Journey di bawahnya
                (tanpa animasi masuk/keluar supaya sambungannya tidak bercelah; quotes.v2 dipasang nanti setelah Projects) */}
            <div className="mt-12">
                <Marquee items={quotes.v1} duration={60} />
            </div>
        </section>
    );
};

export default About;