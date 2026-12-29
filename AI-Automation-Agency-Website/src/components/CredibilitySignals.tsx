import { Clock, Zap, LayoutGrid, Brain } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import FadeIn from './FadeIn';

// Animated counter component
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

const stats = [
  { icon: Clock, stat: 8, suffix: '+', unit: 'years', label: 'Building systems and working with data' },
  { icon: Zap, stat: 200, suffix: '+', unit: '', label: 'Automations running in production' },
  { icon: LayoutGrid, stat: 12, suffix: '+', unit: '', label: 'Industries served worldwide' },
  { icon: Brain, stat: 98, suffix: '%', unit: '', label: 'Client retention rate' },
];

const platformLogos = [
  { name: "Zapier", icon: "⚡" },
  { name: "Make", icon: "🔧" },
  { name: "OpenAI", icon: "🧠" },
  { name: "Anthropic", icon: "🤖" },
  { name: "Supabase", icon: "⚙️" },
  { name: "Retool", icon: "🛠" },
  { name: "Airtable", icon: "📊" },
  { name: "Stripe", icon: "💳" },
  { name: "Slack", icon: "💬" },
  { name: "HubSpot", icon: "🎯" },
];

export default function CredibilitySignals() {
  return (
    <section id="credibility" className="py-24 px-6 bg-[var(--bg-obsidian)] relative overflow-hidden">
      {/* Marquee Section */}
      <div className="mb-20 relative">
        <FadeIn>
          <p className="text-center text-[var(--text-faint)] text-sm uppercase tracking-widest font-medium mb-8">
            Platforms We Integrate
          </p>
        </FadeIn>

        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[var(--bg-obsidian)] to-transparent z-10 top-8" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[var(--bg-obsidian)] to-transparent z-10 top-8" />
        
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex flex-nowrap gap-8 items-center"
          >
            {[...platformLogos, ...platformLogos, ...platformLogos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/5 bg-white/[0.02] whitespace-nowrap hover:border-white/10 hover:bg-white/[0.04] transition-all cursor-default"
              >
                <span className="text-xl">{logo.icon}</span>
                <span className="text-lg font-semibold text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label section-label--accent">Experience</p>
            <h2 className="section-heading">
              Built on real-world results
            </h2>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="glass-card p-8 text-center group hover:border-[var(--accent-500)]/20 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent-500)]/10 border border-[var(--accent-500)]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-[var(--accent-500)]" />
                </div>
                <p className="text-3xl font-bold text-white mb-2">
                  <AnimatedCounter target={item.stat} suffix={item.suffix} />
                  {item.unit && <span className="text-lg ml-1 text-[var(--text-secondary)]">{item.unit}</span>}
                </p>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{item.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
