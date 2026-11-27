import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ArrowUpRight, Calendar, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0, 0, 1] } },
};

export default function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <span className="section-tag">Case Studies</span>
          <h2 className="section-title">Production Dashboards and Analysis</h2>
          <p className="section-subtitle">
            Project documentation covering SQL analysis, Power BI dashboards, data preparation, and sales forecasting.
          </p>
        </motion.div>

        <motion.div
          className="project-cards-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              className="project-card-full"
              variants={cardVariants}
              whileHover={{ y: -3, transition: { duration: 0.2, ease: [0.2, 0, 0, 1] } }}
            >
              {/* Left: Dashboard Preview */}
              <div
                className="project-img-box"
                onClick={() => setSelectedProject(proj)}
                role="button"
                tabIndex={0}
                aria-label={`View ${proj.title} details`}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="project-preview-img"
                  loading="lazy"
                />
                <div className="project-img-overlay">
                  <span className="btn-inspect-overlay">
                    <Eye size={14} /> Inspect Dashboard
                  </span>
                </div>
              </div>

              {/* Right: Details */}
              <div className="project-details-content">
                <div className="project-meta-row">
                  <span className="project-badge-pill">{proj.badge}</span>
                  <span className="project-period">
                    <Calendar size={13} /> {proj.period}
                  </span>
                </div>

                <h3 className="project-title">{proj.title}</h3>
                <div className="project-role-text">{proj.role}</div>
                <p className="project-summary-desc">{proj.summary}</p>

                <div className="project-kpi-grid">
                  {proj.kpis.slice(0, 4).map((kpi, idx) => (
                    <div key={idx} className="project-kpi-card">
                      <div className="project-kpi-label">{kpi.label}</div>
                      <div className="project-kpi-num">{kpi.value}</div>
                    </div>
                  ))}
                </div>

                <div className="project-tools-row">
                  {proj.tools.map((t, idx) => (
                    <span key={idx} className="tool-chip">{t}</span>
                  ))}
                </div>

                <div className="project-action-buttons">
                  <button
                    type="button"
                    className="btn-primary-purple"
                    onClick={() => setSelectedProject(proj)}
                  >
                    View Project Details <ArrowUpRight size={14} />
                  </button>
                  {proj.sqlSnippets && (
                    <button
                      type="button"
                      className="btn-secondary-subtle"
                      onClick={() => setSelectedProject(proj)}
                    >
                      <Code size={13} /> Inspect SQL Query
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
