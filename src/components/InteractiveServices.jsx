import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart,
  Layers,
  FileSpreadsheet,
  Clock,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Zap
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0, 0, 1] } },
};

const tabListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const tabItemVariants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.2, 0, 0, 1] } },
};

const panelVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.2, 0, 0, 1] } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: [0.2, 0, 0, 1] } },
};

const getServiceIcon = (id) => {
  switch (id) {
    case 'data-analytics': return <BarChart size={16} />;
    case 'power-bi': return <Layers size={16} />;
    case 'financial-reporting': return <FileSpreadsheet size={16} />;
    case 'virtual-assistance': return <Clock size={16} />;
    default: return <Zap size={16} />;
  }
};

export default function InteractiveServices() {
  const { services } = portfolioData;
  const [activeServiceId, setActiveServiceId] = useState(services[0].id);
  const [isLoading, setIsLoading] = useState(false);

  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  const handleSelectService = (id) => {
    if (id === activeServiceId) return;
    setIsLoading(true);
    setActiveServiceId(id);
    setTimeout(() => setIsLoading(false), 180);
  };

  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <span className="section-tag">Core Disciplines</span>
          <h2 className="section-title">Technical Capabilities and Deliverables</h2>
          <p className="section-subtitle">
            Comprehensive analytics workflows spanning database queries, automated pipelines,
            interactive dashboards, and executive reporting.
          </p>
        </motion.div>

        <div className="services-showcase-layout">
          {/* Left: Tab List with stagger */}
          <motion.div
            className="services-tabs-menu"
            role="tablist"
            variants={tabListVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {services.map((svc) => {
              const isActive = svc.id === activeServiceId;
              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-tab-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectService(svc.id)}
                  variants={tabItemVariants}
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                >
                  <div className="service-tab-left">
                    <div className="service-tab-icon">
                      {getServiceIcon(svc.id)}
                    </div>
                    <div>
                      <div className="service-tab-title">{svc.title}</div>
                      <div className="service-tab-category">{svc.category}</div>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    color={isActive ? 'var(--color-primary-700)' : 'var(--color-slate-400)'}
                  />
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right: Preview Panel */}
          <motion.div
            className="services-preview-panel"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          >
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="skeleton"
                  variants={panelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div className="skeleton-box" style={{ width: '120px', height: '24px' }}></div>
                    <div className="skeleton-box" style={{ width: '90px', height: '24px' }}></div>
                  </div>
                  <div className="skeleton-box" style={{ width: '200px', height: '30px' }}></div>
                  <div className="skeleton-box" style={{ width: '100%', height: '44px' }}></div>
                  <div className="skeleton-box" style={{ width: '100%', height: '108px' }}></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="skeleton-box" style={{ height: '22px' }}></div>
                    <div className="skeleton-box" style={{ height: '22px' }}></div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={activeService.id}
                  variants={panelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}
                >
                  <div className="preview-panel-header">
                    <div>
                      <span className="preview-category-chip">{activeService.category}</span>
                      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', marginTop: '6px', color: 'var(--color-slate-900)' }}>
                        {activeService.title}
                      </h3>
                    </div>
                    <div className="preview-status-pill">
                      <CheckCircle2 size={13} /> Verified Workflow
                    </div>
                  </div>

                  <p style={{ color: 'var(--color-slate-600)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                    {activeService.description}
                  </p>

                  <div>
                    <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-slate-400)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                      {activeService.metrics.kpiLabel}
                    </div>
                    <div className="preview-kpi-block">
                      <span className="preview-kpi-main">{activeService.metrics.kpi}</span>
                      <span className="preview-kpi-sub">{activeService.metrics.growth}</span>
                    </div>
                  </div>

                  <div className="mini-chart-card">
                    <div className="mini-chart-header">
                      <span>Performance Run Distribution</span>
                      <span style={{ color: 'var(--color-primary-700)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingUp size={13} /> Measured Efficiency
                      </span>
                    </div>
                    <div className="mini-bars-grid">
                      {activeService.metrics.bars.map((val, idx) => (
                        <div key={idx} className="mini-bar-col">
                          <motion.div
                            className="mini-bar-fill"
                            initial={{ height: 0 }}
                            animate={{ height: `${val}%` }}
                            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1], delay: idx * 0.04 }}
                            title={`Period ${idx + 1}: ${val}%`}
                          />
                          <span className="mini-bar-label">P{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--color-slate-800)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                      Standard Deliverables:
                    </div>
                    <div className="deliverables-grid">
                      {activeService.features.map((feat, idx) => (
                        <motion.div
                          key={idx}
                          className="deliverable-item"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 + idx * 0.05, duration: 0.25 }}
                        >
                          <CheckCircle2 size={14} />
                          <span>{feat}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
