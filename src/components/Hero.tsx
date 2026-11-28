import { useRef } from 'react';
import TextType from './TextType';
import { personal } from '../data/index';
import heroImg from '../assets/nikohoc-hero.jpg';
import { Github, Linkedin, Instagram } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Link sosial yang tampil di bagian bawah hero
const socialLinks = [
    { label: "GitHub", href: personal.socials.github, Icon: Github },
    { label: "LinkedIn", href: personal.socials.linkedin, Icon: Linkedin },
    { label: "Instagram", href: personal.socials.instagram, Icon: Instagram },
];

const Hero = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();

    // Saat di-scroll: NIKO bergeser ke kiri, HOC ke kanan, lalu memudar
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
    const nikoX = useTransform(scrollYProgress, [0, 1], [0, -220]);
    const hocX = useTransform(scrollYProgress, [0, 1], [0, 220]);
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    // Melayang naik-turun (18px, 5 detik), HOC sedikit tertinggal agar tidak kaku
    const float = (delay: number) =>
        reduceMotion
            ? undefined
            : {
                  animate: { y: [0, -18, 0] },
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay },
              };

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative h-svh min-h-[600px] w-full overflow-hidden bg-[#0c0c0c] bg-[radial-gradient(ellipse_at_50%_40%,#181818_0%,#131313_35%,#0c0c0c_70%,#080808_100%)]"
        >

            {/* FOTO: HP sedikit dinaikkan, desktop menempel di bawah; semua tepi dipudarkan agar menyatu dengan latar */}
            <motion.img
                src={heroImg}
                alt={`Foto ${personal.name}`}
                width={1672}
                height={941}
                fetchPriority="high"
                className="absolute bottom-[10%] lg:bottom-0 left-1/2 -translate-x-1/2 h-[78%] lg:h-[86%] w-auto max-w-none [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_85%,transparent),linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] [mask-composite:intersect]"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Gradasi bawah: teks bawah tetap terbaca & menyambung ke section berikutnya */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#121316] via-[#121316]/60 to-transparent" />

            {/* NIKO (kiri) - HOC (kanan). HP/tablet: di area dada. Desktop: mengapit wajah */}
            <h1 className="pointer-events-none absolute inset-x-0 top-[66%] lg:top-[50%] -translate-y-1/2 flex justify-between px-5 sm:px-10 lg:px-[4vw] font-display uppercase text-white leading-none tracking-wide text-[23vw] sm:text-[20vw] lg:text-[13vw]">
                {/* lapisan 1: animasi masuk | lapisan 2: geser & pudar saat scroll | lapisan 3: melayang */}
                <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                >
                    <motion.span className="inline-block" style={reduceMotion ? undefined : { x: nikoX, opacity: fade }}>
                        <motion.span className="inline-block" {...float(0)}>
                            Niko
                        </motion.span>
                    </motion.span>
                </motion.span>
                <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                >
                    <motion.span className="inline-block" style={reduceMotion ? undefined : { x: hocX, opacity: fade }}>
                        <motion.span className="inline-block" {...float(1.5)}>
                            Hoc
                        </motion.span>
                    </motion.span>
                </motion.span>
            </h1>

            {/* BAGIAN BAWAH
                HP/tablet: bertumpuk di tengah -> "I am a ..." lalu ikon sosial di bawahnya
                Desktop: ikon sosial di kiri (sejajar NIKO), role di kanan (sejajar HOC)
                Deskripsi singkat disembunyikan dulu; teksnya tetap ada di data/index.ts (personal.briefDescription) */}
            <div className="absolute inset-x-5 bottom-[6%] flex flex-col items-center gap-4 lg:inset-x-[4vw] lg:bottom-[9%] lg:flex-row-reverse lg:items-end lg:justify-between">

                {/* ROLE: HP selalu pas di tengah (ikut bergeser saat diketik); desktop rata kanan */}
                <motion.div
                    className="flex flex-wrap items-baseline justify-center gap-x-2 text-lg sm:text-2xl lg:flex-col lg:items-end lg:gap-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.9 }}
                >
                    <span className="shrink-0 text-gray-400 lg:text-sm">I am a</span>
                    <TextType
                        text={personal.role}
                        typingSpeed={95}
                        deletingSpeed={55}
                        pauseDuration={2600}
                        cursorCharacter="|"
                        className="whitespace-nowrap font-semibold text-white lg:text-3xl"
                        cursorClassName="text-blue-500"
                    />
                </motion.div>

                {/* IKON SOSIAL dalam kotak card */}
                <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.0 }}
                >
                    {socialLinks.map(({ label, href, Icon }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-blue-500/60 hover:bg-blue-500/10 hover:text-white"
                        >
                            <Icon size={20} aria-hidden="true" />
                        </a>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default Hero;