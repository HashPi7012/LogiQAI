import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

const testimonials = [
  {
    quote: "LOGIQAI cut our data entry time by 80%. Our team now focuses on strategy instead of spreadsheets.",
    name: "Sarah M.",
    role: "Operations Manager",
    company: "Logistics Company",
    stars: 5,
  },
  {
    quote: "The audit alone was worth it. They identified inefficiencies we didn't even know existed. Clear, actionable, no fluff.",
    name: "James K.",
    role: "Founder & CEO",
    company: "E-Commerce Brand",
    stars: 5,
  },
  {
    quote: "We went from 15 hours of manual reporting per week to fully automated dashboards. The ROI was immediate.",
    name: "Priya D.",
    role: "Head of Operations",
    company: "SaaS Company",
    stars: 5,
  },
  {
    quote: "They didn't try to sell us everything. They recommended exactly what we needed and delivered on time.",
    name: "Michael T.",
    role: "Managing Director",
    company: "Professional Services",
    stars: 5,
  },
  {
    quote: "Our client onboarding used to take 3 days. Now it's automated and happens in 2 hours. Game changer.",
    name: "Lisa R.",
    role: "Customer Success Lead",
    company: "FinTech Startup",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[var(--bg-surface)] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label">Social Proof</p>
            <h2 className="section-heading mb-4">
              What our <span className="text-gradient">clients say</span>
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg font-light">
              Real results from real businesses.
            </p>
          </FadeIn>
        </div>

        {/* Scrolling testimonial rows */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-10" />

          {/* Row 1 - scroll left */}
          <motion.div
            animate={{ x: [0, -1500] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 mb-6"
          >
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <TestimonialCard key={`r1-${i}`} testimonial={t} />
            ))}
          </motion.div>

          {/* Row 2 - scroll right */}
          <motion.div
            animate={{ x: [-1500, 0] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-6"
          >
            {[...testimonials.slice(2), ...testimonials, ...testimonials.slice(0, 2)].map((t, i) => (
              <TestimonialCard key={`r2-${i}`} testimonial={t} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="glass-card p-6 min-w-[340px] max-w-[380px] flex-shrink-0 group hover:border-[var(--glass-border-active)] transition-all">
      <Quote className="w-8 h-8 text-[var(--primary-500)]/30 mb-4" />
      
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-light mb-6">
        "{testimonial.quote}"
      </p>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-[var(--text-muted)] text-xs">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: testimonial.stars }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[var(--warning)] text-[var(--warning)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
