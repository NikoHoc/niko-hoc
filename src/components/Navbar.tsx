import { navLinks } from "../data";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Transparan di atas hero, jadi solid setelah halaman di-scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const solid = scrolled || isOpen;

    return (
        <nav
            className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
                solid ? "bg-gray-950/85 backdrop-blur-md border-white/10" : "bg-transparent border-transparent"
            }`}
        >
            <div className="mx-auto grid h-16 md:h-20 max-w-7xl grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10">
                <a href="#home" className="justify-self-start font-display text-2xl uppercase tracking-wider text-white">
                    NikoHoc
                </a>

                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((nav) => (
                        <li key={nav.href}>
                            <a
                                href={`#${nav.href}`}
                                className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                            >
                                {nav.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="justify-self-end flex items-center gap-2">
                    <a
                        href="/resume.pdf"
                        download="nikohoc_resume.pdf"
                        className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
                    >
                        <Download size={16} />
                        Resume
                    </a>
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
                        aria-expanded={isOpen}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Menu HP */}
            <div
                inert={!isOpen}
                className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${isOpen ? "max-h-[28rem]" : "max-h-0"}`}
            >
                <ul className="flex flex-col px-5 sm:px-10 pb-5">
                    {navLinks.map((nav) => (
                        <li key={nav.href}>
                            <a
                                href={`#${nav.href}`}
                                onClick={() => setIsOpen(false)}
                                className="block border-b border-white/10 py-3 text-gray-300 hover:text-white"
                            >
                                {nav.name}
                            </a>
                        </li>
                    ))}
                    <li className="pt-4 sm:hidden">
                        <a
                            href="/resume.pdf"
                            download="nikohoc_resume.pdf"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-bold text-black"
                        >
                            <Download size={16} />
                            Resume
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;