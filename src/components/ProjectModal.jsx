import React, { useState } from 'react';
import { X, Copy, Check, CheckCircle2 } from 'lucide-react';

function GlobalSuperstoreDocumentation({ project }) {
  return (
    <div className="global-superstore-documentation">
      <section className="project-doc-section">
        <h3>1. Project Overview</h3>
        <p>{project.summary}</p>
      </section>

      <section className="project-doc-section">
        <h3>2. Business Overview</h3>
        <p>{project.businessOverview}</p>
      </section>

      <section className="project-doc-section">
        <h3>3. Business Problem</h3>
        <p>The task was to understand sales performance and forecast sales for the next seven days. The dashboard answers these questions:</p>
        <ul className="timeline-bullets-list">
          {project.businessQuestions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>4. Dashboard Preview</h3>
        <div className="modal-img-container">
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      <section className="project-doc-section">
        <h3>5. Tools Used</h3>
        <p>{project.toolsDescription}</p>
      </section>

      <section className="project-doc-section">
        <h3>6. Dataset Information and Data Dictionary</h3>
        <p>{project.datasetInfo}</p>
      </section>

      <section className="project-doc-section">
        <h3>7. Data Cleaning Steps</h3>
        <p>The data was cleaned in Power BI before building the dashboard, because errors can lead to incorrect numbers and decisions.</p>
        <ul className="timeline-bullets-list">
          {project.dataPreparation.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>8. KPIs</h3>
        <div className="project-kpi-grid">
          {project.kpis.map((kpi) => (
            <div key={kpi.label} className="project-kpi-card">
              <div className="project-kpi-label">{kpi.label}</div>
              <div className="project-kpi-num">{kpi.value}</div>
              <p className="project-kpi-desc">{kpi.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-doc-section">
        <h3>9. Key Findings</h3>
        <ul className="timeline-bullets-list">
          {project.insights.map((insight) => (
            <li key={insight}>{insight}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>10. Recommendations</h3>
        <ul className="timeline-bullets-list">
          {project.recommendations.map((recommendation) => (
            <li key={recommendation}>{recommendation}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ParchPoseyDocumentation({ project }) {
  return (
    <div className="parch-posey-documentation">
      <section className="project-doc-section">
        <h3>1. Project Overview</h3>
        <p>{project.summary}</p>
      </section>

      <section className="project-doc-section">
        <h3>2. Business Overview</h3>
        <p>{project.businessOverview}</p>
      </section>

      <section className="project-doc-section">
        <h3>3. Business Problem</h3>
        <p>{project.businessProblem}</p>
        <ul className="timeline-bullets-list">
          {project.businessQuestions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>4. Dashboard Preview</h3>
        <p>{project.dashboardDescription}</p>
        <div className="modal-img-container">
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      <section className="project-doc-section">
        <h3>5. Tools Used</h3>
        <ul className="timeline-bullets-list">
          {project.toolDescriptions.map((description) => (
            <li key={description}>{description}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>6. Dataset Information and Data Dictionary</h3>
        <p>{project.datasetInfo}</p>
        <ul className="timeline-bullets-list">
          {project.dataDictionary.map((table) => (
            <li key={table}>{table}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>7. Data Preparation</h3>
        <p>{project.dataPreparationDescription}</p>
        <p className="sql-query-note">Example SQL query:</p>
        {project.sqlSnippets.map((snippet, index) => (
          <div key={snippet}>
            <pre className="code-block-box">
              <code>{snippet}</code>
            </pre>
            <p className="sql-query-note">{project.sqlSnippetDescriptions[index]}</p>
          </div>
        ))}
      </section>

      <section className="project-doc-section">
        <h3>8. KPIs</h3>
        <div className="project-kpi-grid">
          {project.kpis.map((kpi) => (
            <div key={kpi.label} className="project-kpi-card">
              <div className="project-kpi-label">{kpi.label}</div>
              <div className="project-kpi-num">{kpi.value}</div>
              <p className="project-kpi-desc">{kpi.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-doc-section">
        <h3>9. Key Findings</h3>
        <ul className="timeline-bullets-list">
          {project.insights.map((insight) => (
            <li key={insight}>{insight}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>10. Recommendations</h3>
        <ul className="timeline-bullets-list">
          {project.recommendations.map((recommendation) => (
            <li key={recommendation}>{recommendation}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function KoraDocumentation({ project }) {
  return (
    <div className="kora-documentation">
      <section className="project-doc-section">
        <h3>1. Project Overview</h3>
        <p>{project.summary}</p>
        <p>{project.businessOverview}</p>
      </section>

      <section className="project-doc-section">
        <h3>2. Business Background</h3>
        <p>{project.businessOverview}</p>
      </section>

      <section className="project-doc-section">
        <h3>3. Problem Statement</h3>
        <p>{project.businessProblem}</p>
        <ul className="timeline-bullets-list">
          {project.businessQuestions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>4. Project Objectives</h3>
        <ol className="timeline-bullets-list">
          {project.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ol>
      </section>

      <section className="project-doc-section">
        <h3>5. Solution and Approach</h3>
        <p>{project.solutionApproach}</p>
        <h4>Power BI Dashboard</h4>
        <p>The interactive dashboard is titled <strong>Kora Sales Performance, Demand &amp; Cancellation Analysis – 2025</strong>.</p>
        <p>It includes the Total Orders, Total Order Value, Cancelled Value, and Cancelled Orders KPIs, plus top categories, cancellation reasons, monthly order value, cancelled value by branch, cancelled-value percentage by branch, and a status slicer.</p>
        <h4>Dashboard Preview</h4>
        <div className="modal-img-container">
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      <section className="project-doc-section">
        <h3>6. Data Source</h3>
        <p>{project.dataSource}</p>
      </section>

      <section className="project-doc-section">
        <h3>7. Data Tables and Columns</h3>
        <p>{project.datasetInfo}</p>
        <ul className="timeline-bullets-list">
          {project.dataDictionary.map((table) => (
            <li key={table}>{table}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>8. Data Cleaning and Preparation</h3>
        <ul className="timeline-bullets-list">
          {project.dataPreparation.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>9. Key Findings</h3>
        <div className="project-kpi-grid">
          {project.kpis.map((kpi) => (
            <div key={kpi.label} className="project-kpi-card">
              <div className="project-kpi-label">{kpi.label}</div>
              <div className="project-kpi-num">{kpi.value}</div>
            </div>
          ))}
        </div>
        <ul className="timeline-bullets-list">
          {project.insights.map((insight) => (
            <li key={insight}>{insight}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>10. Recommendations</h3>
        <ul className="timeline-bullets-list">
          {project.recommendations.map((recommendation) => (
            <li key={recommendation}>{recommendation}</li>
          ))}
        </ul>
      </section>

      <section className="project-doc-section">
        <h3>11. Conclusion</h3>
        <p>The Kora 2025 analysis provides insight into order performance, customer demand, delivery status, and cancellation patterns across the business.</p>
        <p>The findings show that cancellations are not evenly distributed. Lagos accounts for the largest share of cancelled order value, while credit holds represent the leading cancellation reason by order count.</p>
        <p>Using SQL to analyse the data and Power BI to present the findings gives management a clearer view of performance and areas requiring attention. The recommendations focus on reducing cancellations, improving stock availability, strengthening credit processes, and monitoring pending orders.</p>
      </section>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!project) return null;

  const handleCopyCode = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          <X size={18} />
        </button>

        <div className="modal-body">
          {/* Header */}
          <div style={{ marginBottom: '18px' }}>
            <span className="project-badge-pill" style={{ display: 'inline-block', marginBottom: '8px' }}>
              {project.badge}
            </span>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--color-slate-900)' }}>
              {project.id === 'global-superstore'
                ? 'Documentation Of Global Superstore'
                : project.id === 'parch-posey'
                  ? 'Documentation Of Parch and Posey'
                  : project.id === 'kora-sales-analysis'
                    ? 'Documentation Of Kora 2025 Sales, Demand & Cancellation Analysis'
                    : project.title}
            </h2>
            <div style={{ color: 'var(--color-primary-700)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-xs)', marginTop: '4px' }}>
              {project.role} • {project.period}
            </div>
          </div>

          {project.id === 'global-superstore' ? (
            <GlobalSuperstoreDocumentation project={project} />
          ) : project.id === 'parch-posey' ? (
            <ParchPoseyDocumentation project={project} />
          ) : project.id === 'kora-sales-analysis' ? (
            <KoraDocumentation project={project} />
          ) : (
            <>
          {/* Dashboard Preview Image */}
          <div className="modal-img-container">
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Modal Tabs */}
          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--color-slate-200)', marginBottom: '20px' }}>
            <button
              type="button"
              className={`skill-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview &amp; Metrics
            </button>
            <button
              type="button"
              className={`skill-tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              Business Insights
            </button>
            {project.sqlSnippets && (
              <button
                type="button"
                className={`skill-tab-btn ${activeTab === 'sql' ? 'active' : ''}`}
                onClick={() => setActiveTab('sql')}
              >
                SQL Logic
              </button>
            )}
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-slate-600)', lineHeight: 1.6, marginBottom: '20px' }}>
                {project.summary}
              </p>

              {project.businessOverview && (
                <section className="project-doc-section">
                  <h3>Business Overview</h3>
                  <p>{project.businessOverview}</p>
                </section>
              )}

              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--color-slate-800)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                Key Performance Indicators
              </div>
              <div className="project-kpi-grid" style={{ marginBottom: '24px' }}>
                {project.kpis.map((kpi, idx) => (
                  <div key={idx} className="project-kpi-card">
                    <div className="project-kpi-label">{kpi.label}</div>
                    <div className="project-kpi-num">{kpi.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--color-slate-800)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                Technical Architecture Highlights
              </div>
              <ul className="timeline-bullets-list">
                {project.highlights.map((hl, idx) => (
                  <li key={idx}>{hl}</li>
                ))}
              </ul>

              {project.businessQuestions && (
                <section className="project-doc-section">
                  <h3>Business Questions</h3>
                  <ul className="timeline-bullets-list">
                    {project.businessQuestions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </section>
              )}

              {project.datasetInfo && (
                <section className="project-doc-section">
                  <h3>Dataset Information</h3>
                  <p>{project.datasetInfo}</p>
                  {project.dataDictionary && (
                    <ul className="timeline-bullets-list">
                      {project.dataDictionary.map((table) => (
                        <li key={table}>{table}</li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {project.dataPreparation && (
                <section className="project-doc-section">
                  <h3>Data Preparation</h3>
                  <ul className="timeline-bullets-list">
                    {project.dataPreparation.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* Tab 2: Insights */}
          {activeTab === 'insights' && (
            <div>
              <p style={{ color: 'var(--color-slate-600)', fontSize: 'var(--text-sm)', marginBottom: '16px' }}>
                Findings and recommendations based on the analysis:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {project.insights.map((ins, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      background: 'var(--color-slate-50)', 
                      border: '1px solid var(--color-slate-200)', 
                      borderRadius: 'var(--radius-sm)', 
                      padding: '14px 16px',
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start'
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--color-primary-600)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--color-slate-800)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>
                      {ins}
                    </span>
                  </div>
                ))}
              </div>
              {project.recommendations && (
                <section className="project-doc-section">
                  <h3>Recommendations</h3>
                  <ul className="timeline-bullets-list">
                    {project.recommendations.map((recommendation) => (
                      <li key={recommendation}>{recommendation}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* Tab 3: SQL */}
          {activeTab === 'sql' && project.sqlSnippets && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-slate-500)' }}>
                  PostgreSQL Extraction Query
                </span>
                <button
                  type="button"
                  className="btn-secondary-subtle"
                  onClick={() => handleCopyCode(project.sqlSnippets[0], 0)}
                >
                  {copiedIndex === 0 ? <Check size={12} color="var(--color-success)" /> : <Copy size={12} />}
                  {copiedIndex === 0 ? 'Copied' : 'Copy Query'}
                </button>
              </div>
              <pre className="code-block-box">
                <code>{project.sqlSnippets[0]}</code>
              </pre>
            </div>
          )}
            </>
          )}

          {/* Modal Footer */}
          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-slate-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {project.id !== 'global-superstore' && project.id !== 'parch-posey' && project.tools.map((t, idx) => (
                <span key={idx} className="tool-chip">{t}</span>
              ))}
            </div>
            <button
              type="button"
              className="btn-primary-purple"
              style={{ padding: '8px 18px', fontSize: 'var(--text-xs)' }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
