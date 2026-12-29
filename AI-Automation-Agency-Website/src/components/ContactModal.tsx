import { X, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [form, setForm] = useState({ name: '', email: '', business: '', challenge: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    // Reset state after animation
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', business: '', challenge: '' });
    }, 300);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 overflow-y-auto overscroll-contain">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-lg max-h-[90dvh] overflow-y-auto glass-card relative z-10 my-auto"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={handleClose}
              className="sticky top-4 float-right mr-4 mt-4 sm:absolute sm:top-6 sm:right-6 sm:m-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-all z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-2xl bg-[var(--primary-500)]/20 border border-[var(--primary-500)]/30 flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                    <CheckCircle2 className="w-10 h-10 text-[var(--primary-400)]" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Request received</h3>
                  <p className="text-[var(--text-secondary)] text-lg leading-relaxed font-light">
                    We'll review your operations and reach out within 24 hours to schedule your audit.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-10 px-8 py-3 rounded-full bg-white/5 border border-white/10 text-[var(--text-muted)] hover:text-white transition-all"
                  >
                    Return to site
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-10">
                    <p className="text-[var(--accent-500)] font-semibold tracking-widest uppercase text-xs mb-3">
                      LOGIQAI · Free Consultation
                    </p>
                    <h3 className="text-3xl font-bold text-white mb-4 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                      Free Automation Audit
                    </h3>
                    <p className="text-[var(--text-muted)] font-light">
                      Let's identify the manual tasks eating your profit margins.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-muted)] ml-1">Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Smith"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-[var(--text-faint)] outline-none focus:border-[var(--primary-500)]/50 focus:bg-white/10 transition-all font-light"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-muted)] ml-1">Email</label>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-[var(--text-faint)] outline-none focus:border-[var(--primary-500)]/50 focus:bg-white/10 transition-all font-light"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--text-muted)] ml-1">Industry</label>
                      <input
                        type="text"
                        placeholder="Logistics, Legal, e-Commerce..."
                        value={form.business}
                        onChange={e => setForm(f => ({ ...f, business: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-[var(--text-faint)] outline-none focus:border-[var(--primary-500)]/50 focus:bg-white/10 transition-all font-light"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--text-muted)] ml-1">Primary Operational Bottleneck</label>
                      <textarea
                        rows={3}
                        placeholder="What process is causing the most friction in your team?"
                        value={form.challenge}
                        onChange={e => setForm(f => ({ ...f, challenge: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-[var(--text-faint)] outline-none focus:border-[var(--primary-500)]/50 focus:bg-white/10 transition-all font-light resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="primary-button w-full flex items-center justify-center gap-3 py-4 mt-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          Request Audit
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
