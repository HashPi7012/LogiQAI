import { MapPin, AlertCircle, BarChart2, FileText, ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';

const coverItems = [
  { icon: MapPin, text: 'Current process mapping' },
  { icon: AlertCircle, text: 'Bottleneck identification' },
  { icon: BarChart2, text: 'Automation opportunity assessment' },
  { icon: FileText, text: 'Clear, actionable recommendations' },
];

interface AutomationAuditProps {
  onCTA: () => void;
}

export default function AutomationAudit({ onCTA }: AutomationAuditProps) {
  return (
    <section className="py-24 px-6 bg-[var(--bg-obsidian)]">
      <div className="max-w-4xl mx-auto text-center border-y border-white/5 py-24">
        <FadeIn>
          <p className="section-label">Free Offer</p>
          <h2 className="section-heading mb-8">
            Free <span className="text-gradient">Automation Audit</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            A comprehensive review of your current workflows that identifies specific automation opportunities. This audit has value whether you work with us or not.
          </p>

          <div className="glass-card p-8 md:p-10 mb-12 text-left max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-8 text-center">What we cover</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {coverItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[var(--primary-500)]/10 group-hover:border-[var(--primary-500)]/20 transition-all">
                    <item.icon className="w-5 h-5 text-[var(--primary-400)]" />
                  </div>
                  <span className="text-zinc-300 font-light">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onCTA}
            className="primary-button group inline-flex items-center gap-3 py-4 px-10 text-lg"
          >
            Request Your Free Audit
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
