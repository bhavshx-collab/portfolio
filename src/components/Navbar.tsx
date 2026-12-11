import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { config } from '../data/config';
import './Navbar.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export function BrandMonogram() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="3.25" stroke="#111111" strokeWidth="1.5" />
      <text
        x="14.5"
        y="21"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="13.5"
        fontWeight="700"
        fill="#111111"
        textAnchor="middle"
        letterSpacing="-0.5"
      >
        BK
      </text>
      <circle cx="24.5" cy="20.5" r="2" fill="#2457FF" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = ['home', ...navLinks.map(l => l.href.slice(1))];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Monogram + Wordmark */}
          <a
            href="#home"
            className="navbar__logo"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            aria-label="Bhavesh Kumar — Home"
          >
            <BrandMonogram />
            <span className="navbar__name">{config.name}</span>
          </a>

          {/* Simple Horizontal Text Navigation */}
          <nav className="navbar__links" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Outlined Editorial Resume Button */}
          <div className="navbar__actions">
            <a
              href={config.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__resume-btn"
              aria-label="View Resume"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar__menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="navbar__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              ref={menuRef}
              className="navbar__drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label="Mobile navigation"
            >
              <div className="navbar__drawer-header">
                <div className="navbar__logo">
                  <BrandMonogram />
                  <span className="navbar__name navbar__name--mobile">{config.name}</span>
                </div>
                <button
                  className="navbar__menu-toggle"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="navbar__drawer-nav" aria-label="Mobile sections">
                {navLinks.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`navbar__drawer-link ${activeSection === link.href.slice(1) ? 'navbar__drawer-link--active' : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  >
                    <span className="navbar__drawer-link-num font-mono">0{i + 1}</span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              <div className="navbar__drawer-footer">
                <div className="navbar__drawer-resume-row">
                  <a
                    href={config.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ flex: 1 }}
                  >
                    View Resume
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={config.resumeUrl}
                    download={config.resumeFileName}
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    <Download size={14} />
                    Download PDF
                  </a>
                </div>
                <div className="navbar__drawer-socials">
                  <a href={config.github} target="_blank" rel="noopener noreferrer" className="editorial-link">
                    <GithubIcon size={15} /> GitHub
                  </a>
                  <a href={config.linkedin} target="_blank" rel="noopener noreferrer" className="editorial-link">
                    <LinkedinIcon size={15} /> LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
