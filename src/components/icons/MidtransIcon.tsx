import type { IconBaseProps } from "react-icons";

// Logo Midtrans (tiga garis bulat biru), dibuat ulang sebagai SVG karena tidak tersedia di react-icons.
// Bentuknya sama dengan ikon lain: ukuran mengikuti font-size (1em), jadi bisa dipakai seperti <SiReact />.
const MidtransIcon = ({ className, title, ...rest }: IconBaseProps) => (
    <svg
        viewBox="80 80 470 470"
        width="1em"
        height="1em"
        className={className}
        role={title ? "img" : undefined}
        aria-hidden={rest["aria-hidden"] ?? (title ? undefined : true)}
    >
        {title && <title>{title}</title>}
        <rect x="105" y="175" width="60" height="280" rx="30" fill="#8BC9EA" />
        <rect x="285" y="90" width="60" height="450" rx="30" fill="#2F80C1" />
        <rect x="465" y="175" width="60" height="280" rx="30" fill="#00ADDC" />
    </svg>
);

export default MidtransIcon;