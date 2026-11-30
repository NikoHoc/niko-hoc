import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import icon from '../assets/nikohoc-icon.webp';

// Layar pembuka: latar gelap bertekstur (sama seperti section About/Tools), ikon dengan cahaya biru lembut,
// nama dengan font Anton (sama seperti NIKO/HOC di hero), garis progres neon + persentase 0% -> 100%.
export default function SplashScreen({ onLoadingComplete }: { onLoadingComplete: () => void }) {
  const reduceMotion = useReducedMotion();

  // Satu angka progres (0-100) dipakai untuk lebar garis dan teks persentase
  const progress = useMotionValue(0);
  const percent = useTransform(progress, (value) => `${Math.round(value)}%`);
  const barScale = useTransform(progress, (value) => value / 100);

  // Simpan fungsi selesai di ref, supaya animasi tidak diulang kalau komponen induk render ulang
  const doneRef = useRef(onLoadingComplete);
  useEffect(() => {
    doneRef.current = onLoadingComplete;
  }, [onLoadingComplete]);

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: reduceMotion ? 0.6 : 2,
      delay: 0.5,
      ease: 'easeInOut',
      onComplete: () => doneRef.current(),
    });
    return () => controls.stop();
  }, [progress, reduceMotion]);

  return (
    <motion.div
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-grain-dark text-white"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>

      {/* Ikon dengan cahaya biru lembut di belakangnya */}
      <div className="relative">
        <span aria-hidden="true" className="absolute inset-0 scale-150 rounded-full bg-blue-500/25 blur-3xl" />
        <motion.img
          src={icon}
          alt=""
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative h-24 w-24 rounded-full ring-1 ring-white/10 shadow-[0_0_40px_rgba(59,130,246,0.35)] sm:h-28 sm:w-28"
        />
      </div>

      <motion.p
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        className="mt-6 font-display text-5xl uppercase tracking-wider sm:text-6xl"
      >
        NikoHoc
      </motion.p>

      {/* Garis progres neon (sama seperti garis progres scroll di atas halaman) + persentase */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="mt-8 w-56 sm:w-64"
      >
        <div className="h-[3px] rounded-full bg-white/10">
          <motion.div
            style={{ scaleX: barScale }}
            className="h-full origin-left rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.9),0_0_14px_rgba(59,130,246,0.6)]"
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-xs text-gray-400">
          <span>Loading</span>
          <motion.span className="tabular-nums text-blue-300">{percent}</motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
}