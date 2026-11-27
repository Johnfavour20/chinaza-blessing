import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const skillCardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.2, 0, 0, 1] } },
};

export default function SkillsSection() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('technical');

  return (
    <section id="skills" className="skills-section section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <span className="section-tag">Competency Matrix</span>
          <h2 className="section-title">Technical Tools and Applied Skills</h2>
          <p className="section-subtitle">
            Core proficiencies in database querying, business intelligence software, financial spreadsheet modeling, and collaborative execution.
          </p>
        </motion.div>

        {/* Tab Toggle */}
        <div className="skills-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'technical'}
            className={`skill-tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
            onClick={() => setActiveTab('technical')}
          >
            Technical &amp; Software Stack
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'soft'}
            className={`skill-tab-btn ${activeTab === 'soft' ? 'active' : ''}`}
            onClick={() => setActiveTab('soft')}
          >
            Professional Competencies
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'technical' ? (
            <motion.div
              key="technical"
              className="skills-grid-wrapper"
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              {skills.technical.map((sk, idx) => (
                <motion.div
                  key={idx}
                  className="skill-item-card"
                  variants={skillCardVariants}
                  whileHover={{ y: -2, transition: { duration: 0.15 } }}
                >
                  <div className="skill-info-row">
                    <div>
                      <div className="skill-title-name">{sk.name}</div>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-slate-400)' }}>
                        {sk.category}
                      </span>
                    </div>
                    <span className="skill-pct">{sk.level}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <motion.div
                      className="skill-progress-bar"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${sk.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.2, 0, 0, 1], delay: idx * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="soft"
              className="soft-skills-grid"
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              {skills.soft.map((sk, idx) => (
                <motion.div
                  key={idx}
                  className="soft-skill-card"
                  variants={skillCardVariants}
                  whileHover={{ y: -2, transition: { duration: 0.15 } }}
                >
                  <h3 className="soft-skill-name">{sk.name}</h3>
                  <p className="soft-skill-desc">{sk.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
