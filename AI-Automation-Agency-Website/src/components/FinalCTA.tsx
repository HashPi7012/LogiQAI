import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

interface FinalCTAProps {
  onCTA: () => void;
}

export default function FinalCTA({ onCTA }: FinalCTAProps) {
  return (
    <section className="relative py-32 px-6 overflow-hidden border-t border-white/5 bg-[var(--bg-obsidian)]">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[var(--primary-500)]/10 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight leading-[1.1]" style={{ fontFamily: 'var(--font-heading)' }}>
            Ready to see <br />
            <span className="text-gradient">what's possible?</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Find out exactly where your business is losing time — and what it would take to fix it. 
            Recover hours every week without adding more headcount.
          </p>

          <button
            onClick={onCTA}
            className="primary-button group inline-flex items-center gap-3 py-5 px-12 text-xl shadow-[0_0_50px_rgba(99,102,241,0.2)] hover:shadow-[0_0_60px_rgba(99,102,241,0.4)]"
          >
            Request Your Free Audit
            <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="mt-8 text-[var(--text-faint)] text-sm font-light">
            Free. No commitment. Just clarity for your business.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
