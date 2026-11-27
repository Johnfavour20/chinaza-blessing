import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.2, 0, 0, 1] } },
};

export default function ExperienceSection() {
  const { workHistory, education } = portfolioData;

  return (
    <section id="experience" className="experience-section section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <span className="section-tag">Career History</span>
          <h2 className="section-title">Professional Experience and Education</h2>
          <p className="section-subtitle">
            Demonstrated background in financial record-keeping, inventory reconciliation, executive administration, and formal accounting education.
          </p>
        </motion.div>

        <div className="timeline-container">
          <div className="timeline-line" aria-hidden="true"></div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {workHistory.map((item) => (
              <motion.div
                key={item.id}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-bullet" aria-hidden="true"></div>

                <motion.div
                  className="timeline-card"
                  whileHover={{ y: -2, transition: { duration: 0.18 } }}
                >
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <div className="timeline-company">{item.company}</div>
                    </div>
                    <span className="timeline-date-badge">
                      <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      {item.period}
                    </span>
                  </div>

                  <div className="timeline-location">
                    <MapPin size={12} /> {item.location} •{' '}
                    <span style={{ fontWeight: 600, color: 'var(--color-primary-700)' }}>{item.type}</span>
                  </div>

                  <p className="timeline-desc">{item.description}</p>

                  <ul className="timeline-bullets-list">
                    {item.achievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}
                  </ul>

                  <div style={{ marginTop: '14px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {item.skillsUsed.map((sk, idx) => (
                      <span key={idx} className="tool-chip" style={{ fontSize: '0.6875rem' }}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Education Box */}
          <motion.div
            className="education-box"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={18} color="var(--color-accent)" />
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-accent)', fontWeight: 700 }}>
                  Academic Degree
                </span>
                <h3>{education.degree}</h3>
              </div>
            </div>

            <div className="education-meta">
              <span>{education.institution}</span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={12} /> {education.location}
              </span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={12} /> {education.period}
              </span>
            </div>

            <ul className="timeline-bullets-list">
              {education.highlights.map((hl, idx) => (
                <li key={idx} style={{ color: 'rgba(255,255,255,0.85)' }}>{hl}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
