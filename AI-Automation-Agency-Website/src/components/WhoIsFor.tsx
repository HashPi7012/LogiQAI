import { CheckCircle2, XCircle, Settings, Users, Zap, Activity, Sparkles, Ban } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

const forItems = [
  {
    title: "Operations Focused",
    description: "You run a business with real, day-to-day operations that currently feel heavier than they should.",
    icon: Settings,
  },
  {
    title: "Team Productivity",
    description: "Your team is drowning in repetitive tasks that could be automated.",
    icon: Users,
  },
  {
    title: "Disconnected Stack",
    description: "Your tools don't talk to each other, creating data silos and friction.",
    icon: Zap,
  },
  {
    title: "Ready for Change",
    description: "You are prepared to examine and optimize your internal processes.",
    icon: Activity,
  },
  {
    title: "Growth Mindset",
    description: "You want clarity before making technology investments.",
    icon: Sparkles,
  },
];

const notForItems = [
  {
    title: "No Magic Buttons",
    description: "You're looking for a magic AI button that does everything instantly.",
  },
  {
    title: "Hobby Projects",
    description: "You're experimenting with AI as a side project, not for real operations.",
  },
  {
    title: "Instant Results",
    description: "You expect overnight transformation without process change.",
  },
];

export default function WhoIsFor() {
  return (
    <section id="who-is-for" className="py-24 px-6 relative bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label">Alignment</p>
            <h2 className="section-heading mb-4">
              Is this the right fit?
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg font-light">
              We work best with businesses that share these traits.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* For Column */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                <span className="text-[var(--success)] font-semibold text-sm uppercase tracking-widest">This is for you if</span>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {forItems.map((item, index) => (
                <FadeIn key={index} delay={index * 0.08}>
                  <div className={`glass-card p-6 h-full group hover:border-[var(--glass-border-active)] transition-all ${index === 0 ? 'sm:col-span-2' : ''}`}>
                    <item.icon className="w-7 h-7 mb-4 text-[var(--primary-500)] group-hover:text-[var(--primary-400)] transition-colors" />
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-light">{item.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Not For Column */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.2}>
              <div className="flex items-center gap-2 mb-6">
                <Ban className="w-5 h-5 text-[var(--error)]" />
                <span className="text-[var(--error)] font-semibold text-sm uppercase tracking-widest">Not for you if</span>
              </div>
            </FadeIn>
            <div className="flex flex-col gap-4">
              {notForItems.map((item, index) => (
                <FadeIn key={index} delay={0.3 + index * 0.08}>
                  <div className="glass-card p-6 group border-[var(--error)]/5 hover:border-[var(--error)]/20 transition-all opacity-70 hover:opacity-100">
                    <div className="flex items-start gap-4">
                      <XCircle className="w-6 h-6 text-[var(--error)]/50 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-[var(--text-muted)] text-sm leading-relaxed font-light">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
