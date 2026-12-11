import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { config } from '../data/config';
import './About.css';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function About() {
  const specs = [
    { label: 'Institution', value: config.college },
    { label: 'Program', value: config.degree },
    { label: 'Academic Period', value: config.studyPeriod },
    { label: 'Location', value: config.location },
  ];

  return (
    <section id="about" className="section section--bordered about">
      <div className="container">
        <motion.div
          className="section-index"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeIn}
        >
          <span className="section-index__num">01</span>
          <span className="section-index__rule" />
          <span>ABOUT</span>
        </motion.div>

        <motion.h2
          className="section-title about__headline"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeIn}
        >
          Curious by nature.
          <br />
          <span className="about__headline-muted">Building systems with architectural clarity.</span>
        </motion.h2>

        <div className="about__grid">
          {/* Left Column: Editorial Monolith + Spec Table */}
          <motion.aside
            className="about__aside"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease }}
          >
            <div className="about__monolith" aria-hidden="true">
              <div className="about__monolith-grid" />
              <div className="about__monolith-mark">
                <span>BK</span>
                <span className="about__monolith-dot" />
              </div>
              <div className="about__monolith-caption font-mono">
                <span>FIG. 01 — PROFILE PLATE</span>
                <span>{config.graduationYear}</span>
              </div>
            </div>

            <dl className="about__specs">
              {specs.map((item) => (
                <div key={item.label} className="about__spec-row">
                  <dt className="about__spec-label font-mono">{item.label}</dt>
                  <dd className="about__spec-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>

          {/* Right Column: Narrative & Core Pillars */}
          <motion.div
            className="about__body"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
          >
            <div className="about__prose">
              {config.longBio.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about__pillars">
              <div className="about__pillars-label font-mono">CORE FOCUS AREAS</div>
              <div className="about__pillars-grid">
                {config.editorialPillars.map((pillar, idx) => (
                  <div key={pillar} className="about__pillar-item">
                    <span className="about__pillar-num font-mono">0{idx + 1}</span>
                    <span className="about__pillar-name">{pillar}</span>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="about__quote">
              <p>
                I learn through implementation — picking up a new technology means building something
                meaningful with it, not just reading the documentation.
              </p>
            </blockquote>

            <div className="about__actions">
              <a
                href={config.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                View Resume
                <ArrowUpRight size={15} />
              </a>
              <a
                href={config.resumeUrl}
                download={config.resumeFileName}
                className="editorial-link"
              >
                Download PDF
                <Download size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
