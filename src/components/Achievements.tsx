import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { achievements } from '../data/config';
import './Achievements.css';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="section section--bordered achievements">
      <div className="container">
        <div className="achievements__layout">
          <div className="achievements__intro">
            <motion.div
              className="section-index"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease }}
            >
              <span className="section-index__num">05</span>
              <span className="section-index__rule" />
              <span>CREDENTIALS</span>
            </motion.div>

            <motion.h2
              className="section-title achievements__headline"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease }}
            >
              Courses &amp;
              <br />
              <span className="achievements__headline-muted">verified study.</span>
            </motion.h2>
          </div>

          <div className="achievements__list">
            {achievements.map((item, i) => (
              <motion.article
                key={item.id}
                className="credential-row"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
              >
                <div className="credential-row__top">
                  <div className="credential-row__issuer font-mono">
                    {item.issuer} · {item.date}
                  </div>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link credential-row__verify"
                    >
                      Verify
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                <h3 className="credential-row__title">{item.title}</h3>
                <p className="credential-row__desc">{item.description}</p>

                {item.skills && item.skills.length > 0 && (
                  <div className="credential-row__skills">
                    {item.skills.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
