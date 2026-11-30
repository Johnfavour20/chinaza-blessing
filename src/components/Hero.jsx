import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.2, 0, 0, 1], delay },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.2, 0, 0, 1], delay: 0.15 },
  },
};

export default function Hero({ onOpenConsultation }) {
  const { personal } = portfolioData;

  return (
    <section id="home" className="hero-wrapper">
      <div className="container">
        <div className="hero-content-grid">
          {/* Left Column */}
          <div className="hero-left">
            <motion.span
              className="hero-badge-clean"
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              Data Analytics and Financial Reporting specialist
            </motion.span>

            <motion.h1
              className="hero-headline"
              custom={0.08}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              I Transform Complex Datasets into Structured Financial Intelligence
            </motion.h1>

            <motion.p
              className="hero-subheadline"
              custom={0.16}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              Accounting graduate with proven expertise in Power BI dashboard development,
              PostgreSQL data querying, Python data analysis, and commercial performance tracking.
            </motion.p>

            <motion.div
              className="hero-buttons"
              custom={0.24}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <a href="#projects" className="btn-white-pill">
                View Case Studies <ArrowRight size={15} />
              </a>
              <button
                type="button"
                className="btn-outline-white"
                onClick={onOpenConsultation}
              >
                Schedule Consultation
              </button>
            </motion.div>

            <motion.div
              className="hero-quick-contacts"
              custom={0.32}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <div className="contact-pill-item">
                <MapPin size={14} />
                <span>Port Harcourt, Nigeria</span>
              </div>
              <a href={`tel:${personal.phone}`} className="contact-pill-item">
                <Phone size={14} />
                <span>{personal.phoneDisplay}</span>
              </a>
              <a href={`mailto:${personal.email}`} className="contact-pill-item">
                <Mail size={14} />
                <span>{personal.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Portrait Stage */}
          <motion.div
            className="hero-right"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
          >
            <div className="hero-portrait-stage">
              <div className="hero-yellow-circle" aria-hidden="true"></div>

              <div className="hero-portrait-img-wrapper">
                <img
                  src="/assets/picmr.jpeg"
                  alt="Nwaozuzu Chinaza Blessing, Data Analyst"
                  className="hero-portrait-img"
                  loading="eager"
                />
              </div>

              {/* Verified Professional Pill */}
              <motion.div
                className="floating-badge-top"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0, 0, 1], delay: 0.5 }}
              >
                <img
                  src="/assets/picmr.jpeg"
                  alt="Chinaza"
                  className="badge-avatar"
                />
                <div>
                  <div className="badge-name">Chinaza Blessing</div>
                  <div className="badge-sub">B.Sc. Accounting &amp; Data Analyst</div>
                </div>
              </motion.div>

              {/* Metrics Summary Badge */}
              <motion.div
                className="floating-experience-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0, 0, 1], delay: 0.6 }}
              >
                <div className="exp-card-header">Production Analytics Tracked</div>
                <div className="exp-card-row">
                  <span className="exp-kpi-metric">$25.4M+</span>
                  <span className="exp-status-chip">Reconciled</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="hero-wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path
            d="M0,16 C360,56 720,4 1080,42 C1260,54 1360,28 1440,32 L1440,60 L0,60 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
