import { useRef } from "react";
import { useInView } from "framer-motion";

type MarqueeProps = {
    items: string[];
    reverse?: boolean;
    duration?: number; // detik untuk satu putaran penuh
};

// Pita teks berjalan selebar layar. Warna selang-seling biru/putih, dipisah titik.
// Diam total kalau pengunjung memilih "kurangi gerakan".
const Marquee = ({ items, reverse = false, duration = 40 }: MarqueeProps) => {
    // Setengah track = item diulang 4x (jumlahnya selalu genap, jadi selang-seling warna tetap rapi saat berulang)
    const half = Array.from({ length: 4 }, () => items).flat();
    const track = [...half, ...half];

    // Animasi hanya jalan saat pita (hampir) terlihat di layar, supaya tidak membebani HP saat scroll di section lain
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { margin: "200px 0px" });

    return (
        <div ref={ref} className="overflow-hidden border-y border-white/10 bg-black py-4 sm:py-5">
            <p className="sr-only">{items.join(", ")}</p>
            <div
                aria-hidden="true"
                className={`flex w-max animate-marquee motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`}
                style={{ animationDuration: `${duration}s`, animationPlayState: inView ? "running" : "paused" }}
            >
                {track.map((text, i) => (
                    <span
                        key={i}
                        className="flex items-center whitespace-nowrap font-montserrat font-black uppercase tracking-tight text-3xl sm:text-5xl lg:text-6xl"
                    >
                        <span className={i % 2 === 0 ? "text-blue-400" : "text-white"}>{text}</span>
                        <span className="mx-6 sm:mx-10 text-xl sm:text-3xl text-blue-400">•</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Marquee;