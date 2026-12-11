import React from 'react';
import { ArrowUp, Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { BrandMonogram } from './Navbar';
import { config } from '../data/config';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <BrandMonogram />
          <div>
            <div className="footer__name">{config.name}</div>
            <div className="footer__tagline">{config.tagline}</div>
          </div>
        </div>

        <div className="footer__links">
          <a
            href={config.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link footer__text-link"
          >
            Resume
            <ArrowUpRight size={13} />
          </a>
          <a
            href={config.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="GitHub"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href={config.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={15} />
          </a>
          <a
            href={`mailto:${config.email}`}
            className="footer__icon-link"
            aria-label="Email"
          >
            <Mail size={15} />
          </a>
        </div>

        <div className="footer__right">
          <span className="footer__credit font-mono">
            © {year} {config.name} · {config.location}
          </span>
          <button
            type="button"
            className="footer__back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
