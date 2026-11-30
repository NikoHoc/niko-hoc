import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { FaDiscord, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { motion, useAnimate, useInView, useReducedMotion, type Variants } from "framer-motion";
import { personal } from "../data/index";
import ScrollReveal from "./ScrollReveal";

const EASE = [0.22, 1, 0.36, 1] as const;

// Nomor WhatsApp untuk link wa.me (hanya angka): "+62 812-5702-6600" -> "6281257026600"
const whatsappNumber = personal.contact.phone.replace(/\D/g, "");

// Sosial media + warna brand masing-masing (dipakai saat hover). Link yang masih kosong tidak ditampilkan.
const socialLinks = [
    { label: "GitHub", href: personal.socials.github, Icon: FaGithub, brand: "#181717" },
    { label: "LinkedIn", href: personal.socials.linkedin, Icon: FaLinkedinIn, brand: "#0A66C2" },
    { label: "Instagram", href: personal.socials.instagram, Icon: FaInstagram, brand: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)" },
    { label: "Discord", href: personal.socials.discord, Icon: FaDiscord, brand: "#5865F2" },
].filter((social) => social.href);

// Judul raksasa: tiap baris "naik" dari balik garis bawahnya, berurutan
const lineReveal: Variants = {
    hidden: { y: "105%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease: EASE, delay: i * 0.12 } }),
};

const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30";

// ===== Tombol bulat panjang dengan efek hover "mengisi dari kiri" (sama seperti tombol Resume di navbar) =====
const sweepButton =
    "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 font-semibold transition-colors duration-500";
const sweepFill =
    "absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100";

const Contact = () => {
    const reduceMotion = useReducedMotion();
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

    // ===== Kilau di kartu form (sama seperti kartu Who am I di About): menyapu kiri ke kanan tiap beberapa detik =====
    // Hanya berjalan selama kartu terlihat di layar
    const formRef = useRef<HTMLFormElement>(null);
    const formVisible = useInView(formRef, { amount: 0.3 });
    const [shineRef, animateShine] = useAnimate<HTMLSpanElement>();
    useEffect(() => {
        if (!formVisible || reduceMotion || !shineRef.current) return;
        const controls = animateShine(
            shineRef.current,
            { x: ["-120%", "260%"] },
            { duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }
        );
        return () => controls.stop();
    }, [formVisible, reduceMotion, animateShine, shineRef]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Form membuka aplikasi email pengunjung dengan pesan yang sudah terisi
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
        window.location.href = `mailto:${personal.socials.email_address}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id="contact" className="overflow-hidden bg-grain pt-24 pb-24 text-gray-900">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* HEADER: masuk & keluar dari kiri; garis bawah sepanjang teks judul */}
                <ScrollReveal from="left" className="mb-10">
                    <div className="w-fit">
                        <h2 className="mb-2 font-poppins text-4xl font-bold text-gray-900">Contact</h2>
                        <div className="h-0.5 w-full rounded-full bg-blue-600"></div>
                    </div>
                    <p className="mt-3 font-mono text-sm italic text-gray-600">// Let's work together...</p>
                </ScrollReveal>

                <div className="grid items-start gap-10 lg:grid-cols-12">
                    {/* KIRI: judul raksasa, deskripsi, tombol Email & WhatsApp, sosial media */}
                    <div className="lg:col-span-6">
                        {/* Judul raksasa (font sama dengan NIKO/HOC di hero).
                            Pemicu animasi ada di blok judulnya (selalu terlihat), bukan di tiap baris yang masih tersembunyi */}
                        <motion.p
                            initial={reduceMotion ? false : "hidden"}
                            whileInView="show"
                            viewport={{ amount: 0.5 }}
                            className="font-display uppercase leading-[0.9] tracking-wide text-[15vw] sm:text-[12vw] lg:text-[5.5rem] xl:text-[6.5rem]"
                        >
                            {personal.contact.ctaLines.map((line, i) => (
                                <span key={line} className="block overflow-hidden pb-[0.06em]">
                                    <motion.span className={`block ${i === 1 ? "text-blue-600" : "text-gray-900"}`} custom={i} variants={lineReveal}>
                                        {line}
                                    </motion.span>
                                </span>
                            ))}
                        </motion.p>

                        <ScrollReveal from="left">
                            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed text-gray-600 md:text-lg">
                                {personal.contact.description}
                            </p>
                            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-500">
                                <MapPin size={16} aria-hidden="true" />
                                Based in {personal.contact.location}
                            </p>

                            {/* Tombol langsung (email & nomor tidak ditampilkan mentah, cukup tombolnya).
                                Dua-duanya putih dengan ikon berwarna, supaya tombol biru "Send message" tetap jadi yang paling menonjol */}
                            <div className="mt-8 flex flex-wrap gap-3">
                                {/* Email: saat hover terisi biru dari kiri, teks & ikon jadi putih */}
                                <a
                                    href={personal.socials.gmail}
                                    className={`${sweepButton} border border-gray-200 bg-white text-gray-900 shadow-sm hover:border-blue-600 hover:text-white focus-visible:text-white`}
                                >
                                    <span aria-hidden="true" className={`${sweepFill} bg-blue-600`} />
                                    <Mail size={18} aria-hidden="true" className="relative text-blue-600 transition-colors duration-500 group-hover:text-white group-focus-visible:text-white" />
                                    <span className="relative">Email me</span>
                                </a>
                                {/* WhatsApp: saat hover terisi hijau WhatsApp dari kiri, teks tetap gelap supaya terbaca */}
                                <a
                                    href={`https://wa.me/${whatsappNumber}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${sweepButton} border border-gray-200 bg-white text-gray-900 shadow-sm hover:border-[#25D366]`}
                                >
                                    <span aria-hidden="true" className={`${sweepFill} bg-[#25D366]`} />
                                    <FaWhatsapp size={19} aria-hidden="true" className="relative text-[#25D366] transition-colors duration-500 group-hover:text-gray-900 group-focus-visible:text-gray-900" />
                                    <span className="relative">Chat on WhatsApp</span>
                                </a>
                            </div>

                            <div className="mt-8">
                                <p className="text-xs font-medium text-gray-500">Find me on</p>
                                <div className="mt-3 flex gap-3">
                                    {socialLinks.map(({ label, href, Icon, brand }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            // Hover: warna brand naik dari bawah, ikon jadi putih, kotak sedikit terangkat
                                            className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-[color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-transparent hover:text-white focus-visible:text-white"
                                        >
                                            <span
                                                aria-hidden="true"
                                                style={{ background: brand }}
                                                className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
                                            />
                                            <Icon size={19} aria-hidden="true" className="relative" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* KANAN: form dalam kartu gelap dengan kilau, sejajar dengan judul raksasa */}
                    <ScrollReveal from="right" className="lg:col-span-6">
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#16264a] via-[#0b1426] to-[#0b1426] p-6 text-white shadow-[0_30px_60px_-30px_rgba(11,20,38,0.6)] sm:p-8"
                        >
                            <motion.span
                                ref={shineRef}
                                aria-hidden="true"
                                style={{ x: "-120%", skewX: -12 }}
                                className="pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-[linear-gradient(105deg,transparent_0%,rgba(147,197,253,0.10)_40%,rgba(255,255,255,0.16)_50%,rgba(147,197,253,0.10)_60%,transparent_100%)]"
                            />

                            {/* Isi form diberi "relative" supaya tampil di atas kilau */}
                            <div className="relative">
                                <p className="font-poppins text-xl font-bold">Send me a message</p>
                                <p className="mt-1 text-sm text-gray-400">Your email app opens with the message ready to send.</p>

                                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                                        <input id="name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                                        <input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-col gap-1.5">
                                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                                    <input id="subject" name="subject" type="text" required value={formData.subject} onChange={handleChange} placeholder="Collaboration / Project inquiry" className={inputClass} />
                                </div>
                                <div className="mt-4 flex flex-col gap-1.5">
                                    <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                                    <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange} placeholder="Let's talk about..." className={`${inputClass} resize-none`} />
                                </div>

                                {/* Kirim: biru, saat hover terisi putih dari kiri dan ikon pesawat "terbang" */}
                                <button
                                    type="submit"
                                    className={`${sweepButton} mt-6 w-full bg-blue-600 text-white hover:text-[#0b1426] focus-visible:text-[#0b1426]`}
                                >
                                    <span aria-hidden="true" className={`${sweepFill} bg-white`} />
                                    <Send size={18} aria-hidden="true" className="relative transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                                    <span className="relative">Send message</span>
                                </button>
                            </div>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export default Contact;