import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Tombol "kembali ke atas" yang melayang di pojok kanan bawah.
// Muncul setelah halaman di-scroll melewati Hero, dan disembunyikan saat footer terlihat
// (footer sudah punya tombol Back to top sendiri, jadi tidak dobel).
const BackToTop = () => {
    const reduceMotion = useReducedMotion();
    const [pastHero, setPastHero] = useState(false);
    const [footerVisible, setFooterVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const footer = document.getElementById("footer");
        if (!footer) return;
        const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    const show = pastHero && !footerVisible;

    return (
        <AnimatePresence>
            {show && (
                <motion.a
                    href="#home"
                    aria-label="Back to top"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    // Kaca gelap buram (terlihat di section terang maupun gelap) + garis tepi terang + pantulan cahaya di atas.
                    // Hover: cahaya putih lembut, panah naik sedikit
                    className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-gray-950/60 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition-[box-shadow,border-color] duration-300 hover:border-white/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_18px_rgba(255,255,255,0.3),0_10px_30px_-10px_rgba(0,0,0,0.6)] sm:bottom-6 sm:right-6"
                >
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-1.5 top-0.5 h-1/2 rounded-t-full bg-gradient-to-b from-white/20 to-transparent" />
                    <ArrowUp size={20} aria-hidden="true" className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
                </motion.a>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;