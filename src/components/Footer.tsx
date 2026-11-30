import { ArrowUp } from "lucide-react";
import { personal } from "../data";

// Footer: logo besar + kalimat singkat di kiri, tombol "Back to top" di kanan;
// baris bawah: hak cipta + teknologi yang dipakai. Sosial media cukup di section Contact (tidak dobel).
const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer id="footer" className="border-t border-white/10 bg-[#0b0c0f] text-gray-400">
            <div className="mx-auto w-full max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-end justify-between gap-8">
                    <div>
                        {/* Logo besar: saat di-hover, huruf bercahaya biru lembut (glow), sama seperti navbar */}
                        <a
                            href="#home"
                            className="font-display text-5xl uppercase tracking-wider text-white transition-[text-shadow] duration-300 hover:[text-shadow:0_0_14px_rgba(96,165,250,0.85),0_0_36px_rgba(59,130,246,0.5)] focus-visible:[text-shadow:0_0_14px_rgba(96,165,250,0.85),0_0_36px_rgba(59,130,246,0.5)] sm:text-6xl"
                        >
                            {personal.nickname}
                        </a>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed">{personal.briefDescription}</p>
                    </div>

                    {/* Back to top: lingkaran terisi putih dari bawah, panah naik sedikit */}
                    <a href="#home" className="group inline-flex items-center gap-3 text-sm font-medium text-gray-300 transition-colors hover:text-white">
                        Back to top
                        <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/15 transition-colors group-hover:border-white">
                            <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                            <ArrowUp size={18} aria-hidden="true" className="relative transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:text-gray-900" />
                        </span>
                    </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs">
                    <p>© {year} {personal.name}. All rights reserved.</p>
                    <p>Built with React, Tailwind CSS & Framer Motion</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;