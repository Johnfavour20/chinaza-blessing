import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

/* ---------- Custom SVG Icons (replaces generic lucide icons) ---------- */

function IconDataPipeline() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Cylinder for database */}
      <ellipse cx="12" cy="5" rx="7" ry="2.5" />
      <path d="M5 5v4c0 1.38 3.13 2.5 7 2.5S19 10.38 19 9V5" />
      <path d="M5 9v4c0 1.38 3.13 2.5 7 2.5S19 13.38 19 13V9" />
      {/* Arrow flowing out */}
      <path d="M12 15.5v3" />
      <path d="M10 17l2 2 2-2" />
    </svg>
  );
}

function IconDashboard() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Monitor frame */}
      <rect x="2" y="3" width="20" height="13" rx="2" />
      {/* KPI grid lines inside */}
      <path d="M7 8h2M7 11h4" />
      {/* Bar chart inside */}
      <rect x="13" y="10" width="2" height="3" fill="currentColor" stroke="none" />
      <rect x="16" y="8" width="2" height="5" fill="currentColor" stroke="none" />
      {/* Stand */}
      <path d="M8 21h8M12 16v5" />
    </svg>
  );
}

function IconInsight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Line chart */}
      <polyline points="3 17 8 12 12 15 16 9 21 7" />
      {/* Rising arrow on top right */}
      <path d="M18 7h3v3" />
      {/* Axis lines */}
      <path d="M3 7v10h18" />
    </svg>
  );
}

/* ---------- Animation Variants ---------- */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.2, 0, 0, 1],
    },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.2, 0, 0, 1] },
  },
};

/* ---------- Icon Map ---------- */
const icons = {
  'wf-1': <IconDataPipeline />,
  'wf-2': <IconDashboard />,
  'wf-3': <IconInsight />,
};

export default function WorkflowSection() {
  const { workflow } = portfolioData;

  return (
    <section id="workflow" className="workflow-section">
      <div className="container">
        {/* Animated Section Header */}
        <motion.div
          className="section-header"
          style={{ marginBottom: '36px' }}
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <span className="section-tag">Analytical Process</span>
          <h2 className="section-title">Data Lifecycle and Pipeline Architecture</h2>
          <p className="section-subtitle">
            A structured three-stage methodology ensuring data accuracy, model integrity, and commercial utility.
          </p>
        </motion.div>

        {/* Staggered Card Grid */}
        <motion.div
          className="workflow-cards-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {workflow.map((item) => (
            <motion.div
              key={item.id}
              className="workflow-card"
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.2, 0, 0, 1] } }}
            >
              <div className="workflow-card-top">
                <div className="workflow-icon-box">
                  {icons[item.id]}
                </div>
                <span className="workflow-step-pill">{item.badge}</span>
              </div>

              <div className="workflow-card-subtitle">{item.subtitle}</div>
              <h3 className="workflow-card-title">{item.title}</h3>
              <p className="workflow-card-desc">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
