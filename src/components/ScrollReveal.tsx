import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ScrollRevealProps = {
    children: ReactNode;
    className?: string;
    // Arah datang & pergi: "left" = masuk dari kiri lalu keluar ke kiri (seperti NIKO di hero),
    // "right" = dari/ke kanan (seperti HOC), "bottom" = naik dari bawah lalu keluar ke atas
    from?: "left" | "right" | "bottom";
};

const DISTANCE = 160; // px, seberapa jauh elemen bergeser

const ScrollReveal = ({ children, className = "", from = "bottom" }: ScrollRevealProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // MASUK: dari saat bagian atas elemen menyentuh bawah layar, sampai berada di 75% tinggi layar
    const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 75%"] });
    // KELUAR: baru mulai saat bagian bawah elemen sudah dekat atas layar (15%, tepat di bawah navbar),
    // jadi elemen tetap utuh selama masih dibaca
    const { scrollYProgress: leave } = useScroll({ target: ref, offset: ["end 15%", "end start"] });

    const sign = from === "left" ? -1 : 1;
    const opacity = useTransform([enter, leave], ([i, o]: number[]) => i * (1 - o));
    const x = useTransform([enter, leave], ([i, o]: number[]) =>
        from === "bottom" ? 0 : sign * DISTANCE * ((1 - i) + o)
    );
    const y = useTransform([enter, leave], ([i, o]: number[]) =>
        from === "bottom" ? 80 * (1 - i) - 80 * o : 0
    );

    return (
        // will-change: elemen jadi "lapisan" sendiri, jadi geser & pudar saat scroll dikerjakan GPU (tidak digambar ulang tiap frame)
        <motion.div ref={ref} className={`${className} ${reduceMotion ? "" : "will-change-[transform,opacity]"}`} style={reduceMotion ? undefined : { opacity, x, y }}>
            {children}
        </motion.div>
    );
};

export default ScrollReveal;