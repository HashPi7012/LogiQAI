import { Phone, ClipboardList, FileCheck, CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';

const steps = [
  {
    icon: Phone,
    title: 'Short Intro Call',
    duration: '15 minutes',
    description: "We'll ask about your business and current challenges. No sales pitch.",
  },
  {
    icon: ClipboardList,
    title: 'Process Review',
    duration: 'At your pace',
    description: "We'll examine how work flows through your operations today.",
  },
  {
    icon: FileCheck,
    title: 'Clear Recommendations',
    duration: 'Detailed report',
    description: "You'll receive a report with specific automation opportunities.",
  },
  {
    icon: CheckCircle2,
    title: 'You Decide',
    duration: 'No pressure',
    description: 'No pressure. You choose what makes sense for your business.',
  },
];

export default function WhatHappensNext() {
  return (
    <section className="py-24 px-6 bg-[var(--bg-surface)] relative border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label">The Path</p>
            <h2 className="section-heading mb-6">
              What happens next?
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg font-light">
              Simple, straightforward, and entirely respectful of your time.
            </p>
          </FadeIn>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--primary-500)]/30 via-[var(--primary-500)]/10 to-transparent" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className={`relative flex items-start gap-6 md:gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--bg-obsidian)] border-2 border-[var(--primary-500)]/40 z-10 mt-8">
                    <div className="w-2 h-2 rounded-full bg-[var(--primary-500)] absolute inset-1" />
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="glass-card p-6 group hover:border-[var(--glass-border-active)] transition-all">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--primary-500)]/10 border border-[var(--primary-500)]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <step.icon className="w-5 h-5 text-[var(--primary-400)]" />
                        </div>
                        <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/5 border border-white/10 text-[var(--text-muted)]">
                          {step.duration}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-[var(--text-muted)] text-sm leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
