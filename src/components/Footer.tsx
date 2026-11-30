import { ArrowUp } from "lucide-react";
import { personal } from "../data";

// Footer: logo besar + kalimat singkat di kiri, tombol "Back to top" di kanan (di HP: di tengah);
// baris bawah: hak cipta di tengah. Sosial media cukup di section Contact (tidak dobel).
const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer id="footer" className="border-t border-white/10 bg-[#0b0c0f] text-gray-400">
            <div className="mx-auto w-full max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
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

                    {/* Back to top: tombol pill ringkas. Hover: putih mengisi dari kiri (sama seperti Resume), panah naik sedikit.
                        Di HP posisinya di tengah */}
                    <a
                        href="#home"
                        className="group relative inline-flex min-h-11 items-center gap-2 self-center overflow-hidden rounded-full border border-white/20 px-5 text-sm font-medium text-gray-200 transition-[color,border-color] duration-500 hover:border-white hover:text-gray-900 focus-visible:text-gray-900 sm:self-auto"
                    >
                        <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                        <span className="relative">Back to top</span>
                        <ArrowUp size={16} aria-hidden="true" className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </a>
                </div>

                <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs">
                    © {year} {personal.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;