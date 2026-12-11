import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/config';
import './Skills.css';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  return (
    <section id="skills" className="section section--bordered skills">
      <div className="container">
        <div className="skills__header">
          <motion.div
            className="section-index"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="section-index__num">03</span>
            <span className="section-index__rule" />
            <span>TECHNICAL INDEX</span>
          </motion.div>

          <motion.h2
            className="section-title skills__headline"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
          >
            Tools, stacks &amp; systems
            <br />
            <span className="skills__headline-muted">I build with.</span>
          </motion.h2>
        </div>

        <div className="skills__index">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              className="skills__row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease }}
            >
              <div className="skills__cat">
                <span className="skills__cat-num font-mono">{category.index}</span>
                <h3 className="skills__cat-title">{category.label}</h3>
              </div>

              <div className="skills__items">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-pill">
                    <span className="skill-pill__code font-mono" aria-hidden="true">
                      {skill.code}
                    </span>
                    <span className="skill-pill__name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
