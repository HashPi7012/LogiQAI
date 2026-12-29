import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';

interface HeroProps {
  onCTA: () => void;
}

// Interactive dot grid background
function DotGrid() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg className="w-full h-full opacity-[0.15]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="mouseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary-500)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--primary-500)" stopOpacity="0" />
          </radialGradient>
          <pattern id="dotPattern" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="15" r="1" fill="var(--text-faint)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotPattern)" />
        <circle
          cx={mousePos.x}
          cy={mousePos.y}
          r="200"
          fill="url(#mouseGlow)"
          style={{ transition: 'cx 0.3s ease-out, cy 0.3s ease-out' }}
        />
      </svg>
    </div>
  );
}

export default function Hero({ onCTA }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Interactive Dot Grid */}
      <DotGrid />

      {/* Aurora Background Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-indigo-500/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-cyan-500/10 blur-[100px]"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Brand badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-sm font-medium border border-white/10 bg-white/5 backdrop-blur-md text-[var(--accent-500)]"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent-500)] animate-pulse" />
          LOGIQAI
        </motion.div>

        {/* Headline with one-time sheen sweep */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="font-bold leading-[1.05] mb-6 text-gradient headline-sheen"
          style={{ fontSize: 'clamp(36px, 7vw, 68px)', fontFamily: 'var(--font-heading)' }}
        >
          We build the systems that let your team think, not type
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[var(--text-secondary)] mb-10 mx-auto leading-relaxed max-w-2xl text-lg md:text-xl font-light"
        >
          AI isn't magic. It's a system that connects your tools, eliminates repetitive work, and gives you back time to focus on what matters.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onCTA}
            className="primary-button group inline-flex items-center gap-2 text-lg"
          >
            Request an Automation Audit
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          
          <p className="text-[var(--text-faint)] text-sm sm:text-base">
            No commitment required. <span className="text-[var(--text-secondary)]">Free and comprehensive.</span>
          </p>
        </motion.div>
      </div>

      {/* Floating logo mark with glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute bottom-10 right-10 md:bottom-20 md:right-20 pointer-events-none"
      >
        <img src="/logiqai-logo.png" alt="" className="w-48 md:w-72 blur-[1px]" />
      </motion.div>
    </section>
  );
}
