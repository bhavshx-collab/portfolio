import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import Magnetic from './Magnetic';
import { config } from '../data/config';
import './Hero.css';

// Lazy-load Three.js scene to keep initial bundle lean and avoid blocking paint
const SculptureCanvas = lazy(() => import('./SculptureCanvas'));

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const handleScrollToWork = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__container">
        {/* Left: Editorial Composition */}
        <div className="hero__content">
          <motion.div
            className="hero__eyebrow font-mono"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{config.eyebrow}</span>
          </motion.div>

          <div className="hero__headings">
            <div className="hero__mask">
              <motion.h1
                className="hero__headline"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease }}
              >
                {config.name}.
              </motion.h1>
            </div>
            <div className="hero__mask">
              <motion.p
                className="hero__subheadline"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.16, ease }}
              >
                {config.tagline}
              </motion.p>
            </div>
          </div>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease }}
          >
            {config.heroDescription}
          </motion.p>

          {/* Actions */}
          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease }}
          >
            <Magnetic>
              <button
                type="button"
                className="btn btn-primary hero__cta-primary"
                onClick={handleScrollToWork}
              >
                Explore my work
                <ArrowRight size={15} />
              </button>
            </Magnetic>

            <div className="hero__resume-group">
              <Magnetic>
                <a
                  href={config.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline hero__cta-secondary"
                  aria-label="View Resume"
                >
                  Resume
                  <ArrowUpRight size={15} />
                </a>
              </Magnetic>
              <a
                href={config.resumeUrl}
                download={config.resumeFileName}
                className="hero__resume-download"
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
              >
                <Download size={15} />
              </a>
            </div>
          </motion.div>

          {/* Editorial Footer Strip */}
          <motion.div
            className="hero__footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.44, ease }}
          >
            <div className="hero__socials">
              <a
                href={config.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={config.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>

            <span className="hero__divider" aria-hidden="true" />

            <div className="hero__meta font-mono">
              <span>{config.location}</span>
              <span className="hero__meta-sep" aria-hidden="true">/</span>
              <span>Class of {config.graduationYear}</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Abstract Metallic 3D Sculpture */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <div className="hero__sculpture-frame">
            <Suspense fallback={<div className="hero__sculpture-placeholder" aria-hidden="true" />}>
              <SculptureCanvas />
            </Suspense>
          </div>
          <div className="hero__sculpture-caption font-mono">
            <span>FIG. 00 — METALLIC RIBBON STUDY</span>
            <span>INTERACTIVE · DRAG TO ORBIT</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
