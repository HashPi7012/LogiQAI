import { 
  UserCheck, FileSpreadsheet, Users, FileText, 
  Mail, Package, Receipt, RefreshCw 
} from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';
import TiltCard from './TiltCard';

const automations = [
  {
    icon: UserCheck,
    title: 'Lead Qualification',
    description: 'Auto-score and route inbound leads based on fit criteria.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Data Entry & Sync',
    description: 'Eliminate copy-paste between spreadsheets, CRMs, and tools.',
  },
  {
    icon: Users,
    title: 'Client Onboarding',
    description: 'Trigger welcome sequences, docs, and access provisioning.',
  },
  {
    icon: FileText,
    title: 'Report Generation',
    description: 'Auto-compile performance dashboards and weekly summaries.',
  },
  {
    icon: Mail,
    title: 'Email Workflows',
    description: 'Smart follow-ups, categorization, and response drafting.',
  },
  {
    icon: Package,
    title: 'Inventory Sync',
    description: 'Real-time stock updates across sales channels and warehouses.',
  },
  {
    icon: Receipt,
    title: 'Invoice Processing',
    description: 'Extract, validate, and route invoices without manual review.',
  },
  {
    icon: RefreshCw,
    title: 'CRM Updates',
    description: 'Keep records current across all platforms automatically.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function WhatWeAutomate() {
  return (
    <section id="what-we-automate" className="py-24 px-6 bg-[var(--bg-obsidian)] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label">Solutions</p>
            <h2 className="section-heading mb-4">
              What we <span className="text-gradient">automate</span>
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg font-light">
              From lead intake to invoice processing — we build systems that handle the work your team shouldn't be doing manually.
            </p>
          </FadeIn>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {automations.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <TiltCard className="glass-card p-6 h-full group hover:border-[var(--glass-border-active)] transition-all cursor-default">
                <div className="w-11 h-11 rounded-xl bg-[var(--primary-500)]/10 border border-[var(--primary-500)]/20 flex items-center justify-center mb-5 group-hover:bg-[var(--primary-500)]/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-5 h-5 text-[var(--primary-400)]" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed font-light">{item.description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
