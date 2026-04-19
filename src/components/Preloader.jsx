import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "../assests/png.png";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    window.addEventListener("resize", checkMobile);

    const timer = setTimeout(() => setLoading(false), 2800);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          {/* Glow */}
          <div className="absolute w-[300px] h-[300px] bg-yellow-500/10 blur-3xl rounded-full"></div>

          {/* Logo */}
          <motion.img
  src={logo}
  alt="Logo"
  initial={{ y: 40, opacity: 0, scale: 0.8 }}
  animate={
    isMobile
      ? {
          scale: [0.8, 1.3, 2.8], // zoom effect
          opacity: [0, 1, 0],
        }
      : {
          // 👇 YOUR ORIGINAL DESKTOP ANIMATION (unchanged)
          y: [40, 0, -window.innerHeight / 2 + 60],
          x: [0, 0, -window.innerWidth / 2 + 100],
          scale: [0.8, 1, 0.6],
          opacity: [0, 1, 1],
        }
  }
  transition={{
    duration: 2.2,
    times: [0, 0.4, 1],
    ease: "easeInOut",
  }}
  className="w-24 md:w-40 object-contain relative z-10"
/>

          {/* Text */}
          {!isMobile && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="absolute bottom-16 text-xs tracking-[0.3em] text-yellow-400"
            >
              Emprial Aura Events
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}