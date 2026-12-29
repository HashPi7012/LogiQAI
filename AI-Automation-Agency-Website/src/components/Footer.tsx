import { Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Solutions', href: '#what-we-automate' },
    { name: 'Process', href: '#process' },
    { name: 'Results', href: '#credibility' },
    { name: 'Who It\'s For', href: '#who-is-for' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navbarHeight = 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/5 bg-[var(--bg-obsidian)]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logiqai-logo.png" 
                alt="LOGIQAI" 
                className="h-10 w-10 rounded-lg object-contain"
              />
              <span className="font-bold text-2xl tracking-tight text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                LOGIQ<span className="text-[var(--accent-500)]">AI</span>
              </span>
            </div>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed max-w-sm mb-6 font-light">
              We build intelligent automation systems that eliminate repetitive work, connect your tools, and give your team back the time to focus on what matters.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="mailto:hello@logiqai.com" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">Navigation</h4>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[var(--text-muted)] text-sm hover:text-white transition-colors font-light"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-[var(--text-muted)] text-sm font-light">
              <a href="mailto:hello@logiqai.com" className="hover:text-white transition-colors">
                hello@logiqai.com
              </a>
              <p>Automation Consulting & Implementation</p>
              <p>Available worldwide · Remote-first</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--text-faint)] text-sm font-light">
              © {currentYear} LOGIQAI. Built on real operations, not hype.
            </p>
            <div className="flex items-center gap-6 text-[var(--text-faint)] text-sm font-light">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
