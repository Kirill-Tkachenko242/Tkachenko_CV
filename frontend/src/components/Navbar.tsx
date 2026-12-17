import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#stack', label: 'Stack' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function printResume() {
    window.print();
  }

  return (
    <header className="nav-wrap">
      <div className="nav-bar glass">
        <Link to="/" className="brand" aria-label="Kirill Tkachenko home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">KT</span>
          <span className="brand-name">Kirill Tkachenko</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
          <Link to="/ai-match" className="nav-ai">AI Match <ArrowUpRight size={14} /></Link>
        </nav>

        <div className="nav-actions">
          <a className="icon-link social-link" href="https://github.com/Kirill-Tkachenko242" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a className="icon-link social-link" href="https://www.linkedin.com/in/kirill-tkachenko-8a6517423" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a className="icon-link social-link" href="mailto:tkachenkokirl26@gmail.com" aria-label="Email">
            <Mail size={17} />
          </a>
          <button type="button" className="print-button" onClick={printResume} aria-label="Print or save CV as PDF">
            <ArrowDownToLine size={15} />
            <span className="print-label-desktop">Print / Save PDF</span>
            <span className="print-label-mobile" aria-hidden="true">Save PDF</span>
          </button>
          <button type="button" className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav glass"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <Link to="/ai-match" onClick={() => setMenuOpen(false)}>AI Job Fit Check <ArrowUpRight size={15} /></Link>
            <button type="button" onClick={printResume}><ArrowDownToLine size={15} /> Print / Save PDF</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
