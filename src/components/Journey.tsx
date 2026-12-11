import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { journey } from '../data/config';
import './Journey.css';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Journey() {
  return (
    <section id="journey" className="section section--bordered journey">
      <div className="container">
        <div className="journey__header">
          <motion.div
            className="section-index"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="section-index__num">04</span>
            <span className="section-index__rule" />
            <span>EDUCATION &amp; EXPERIENCE</span>
          </motion.div>

          <motion.h2
            className="section-title journey__headline"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
          >
            Learning by shipping.
            <br />
            <span className="journey__headline-muted">Grounded in fundamentals.</span>
          </motion.h2>
        </div>

        <div className="journey__timeline">
          {journey.map((item, i) => (
            <motion.article
              key={item.id}
              className="timeline-row"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease }}
            >
              {/* Left: Date & Type */}
              <div className="timeline-row__meta font-mono">
                <span className="timeline-row__period">{item.period}</span>
                <span className="timeline-row__type">{item.typeLabel}</span>
              </div>

              {/* Center Line + Node */}
              <div className="timeline-row__axis" aria-hidden="true">
                <span className={`timeline-row__dot ${i === 0 ? 'timeline-row__dot--accent' : ''}`} />
                {i < journey.length - 1 && <span className="timeline-row__line" />}
              </div>

              {/* Right: Details */}
              <div className="timeline-row__content">
                <h3 className="timeline-row__title">{item.title}</h3>
                <div className="timeline-row__org">{item.organization}</div>
                <p className="timeline-row__desc">{item.description}</p>

                {item.tags && item.tags.length > 0 && (
                  <div className="timeline-row__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {item.link && (
                  <div className="timeline-row__link-wrap">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link timeline-row__link"
                    >
                      Visit Live Site
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
