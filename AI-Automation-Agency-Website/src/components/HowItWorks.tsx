import { Search, AlertCircle, Wrench, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Understand Your System',
    description: 'We map out how work actually flows through your business today, identifying every touchpoint.',
  },
  {
    number: '02',
    icon: AlertCircle,
    title: 'Identify Waste',
    description: 'We find where time gets lost and where manual repetitive work creates team friction.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Design Automations',
    description: 'We create bespoke solutions that fit your real operations, not theoretical ideals.',
  },
  {
    number: '04',
    icon: MessageSquare,
    title: 'Collaborative Growth',
    description: 'You get clear recommendations and decide what to implement based on ROI.',
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="py-24 px-6 bg-[var(--bg-obsidian)] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label">The Roadmap</p>
            <h2 className="section-heading mb-6">
              Our simple <span className="text-gradient">4-step process</span>
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg font-light">
              A structured approach that respects your time and delivers immediate clarity to your operations.
            </p>
          </FadeIn>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Horizontal connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[72px] left-[10%] right-[10%] h-[2px]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full h-full bg-gradient-to-r from-[var(--primary-500)]/50 via-[var(--primary-500)]/20 to-[var(--primary-500)]/50 origin-left"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="glass-card p-8 h-full relative group hover:border-[var(--glass-border-active)] transition-all">
                  {/* Step number badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--primary-500)]/10 border border-[var(--primary-500)]/20 flex items-center justify-center group-hover:bg-[var(--primary-500)]/20 group-hover:scale-110 transition-all duration-300">
                      <step.icon className="w-6 h-6 text-[var(--primary-400)]" />
                    </div>
                    <span className="text-4xl font-bold text-white/[0.04] group-hover:text-[var(--primary-500)]/10 transition-colors duration-500" style={{ fontFamily: 'var(--font-heading)' }}>
                      {step.number}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-light">
                    {step.description}
                  </p>

                  {/* Connection dot (desktop) */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-[14px] top-[72px] w-3 h-3 rounded-full bg-[var(--primary-500)]/40 border-2 border-[var(--bg-obsidian)]" />
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
