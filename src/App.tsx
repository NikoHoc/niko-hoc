import { useState, useEffect } from 'react'; 
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'; 
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Tools from "./components/Tools";
import SplashScreen from './components/SplashScreen';
import BackToTop from './components/BackToTop';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-gray-950 text-slate-200">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <SplashScreen key="splash" onLoadingComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Garis progres scroll di atas halaman: tipis, biru neon dengan cahaya lembut */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-[3px] bg-blue-400 origin-left z-100 shadow-[0_0_6px_rgba(96,165,250,0.9),0_0_14px_rgba(59,130,246,0.6)]"
              style={{ scaleX }}
            />

            <Navbar />
            <main>
              <Hero />
              <About />
              <Journey />
              <Project />
              <Tools />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App;