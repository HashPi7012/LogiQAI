import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onCTA?: () => void;
}

export default function Navbar({ onCTA }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div 
          className={`flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full border ${
            isScrolled 
              ? 'bg-[var(--glass-bg)] border-[var(--glass-border)] backdrop-blur-xl shadow-2xl' 
              : 'bg-transparent border-transparent'
          }`}
        >
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src="/logiqai-logo.png" 
                alt="LOGIQAI" 
                className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 rounded-lg bg-[var(--primary-500)] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              LOGIQ<span className="text-[var(--accent-500)]">AI</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={onCTA}
              className="px-5 py-2 rounded-full bg-[var(--primary-500)] text-white text-sm font-semibold hover:bg-[var(--primary-400)] transition-all duration-300 shadow-[var(--glow-primary)] hover:shadow-[var(--glow-primary-hover)]"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-[var(--text-secondary)] hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 p-6 glass-card md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-[var(--text-secondary)] hover:text-white transition-colors"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/5" />
              <button 
                onClick={() => { onCTA?.(); setIsMobileMenuOpen(false); }}
                className="primary-button w-full text-center"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
