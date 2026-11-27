import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ConsultationModal({ isOpen, onClose }) {
  const { personal } = portfolioData;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [consultData, setConsultData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Power BI Dashboard Architecture',
    preferredDate: '',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      const subject = encodeURIComponent(`Consultation Booking: ${consultData.topic} - ${consultData.name}`);
      const body = encodeURIComponent(`Name: ${consultData.name}\nEmail: ${consultData.email}\nPhone: ${consultData.phone}\nTopic: ${consultData.topic}\nTarget Date: ${consultData.preferredDate}\n\nContext:\n${consultData.notes}`);
      window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`, '_blank');
    }, 700);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div 
        className="modal-content-card" 
        style={{ maxWidth: '580px' }} 
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close consultation modal"
        >
          <X size={18} />
        </button>

        <div className="modal-body">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <span className="section-tag" style={{ marginBottom: '8px' }}>
              Strategic Discussion
            </span>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--color-slate-900)' }}>
              Schedule Technical Consultation
            </h3>
            <p style={{ color: 'var(--color-slate-500)', fontSize: 'var(--text-xs)', marginTop: '4px' }}>
              Direct discussion regarding your database architecture, Power BI goals, or reporting requirements.
            </p>
          </div>

          {submitted ? (
            <div style={{ background: 'var(--color-success-bg)', border: '1px solid var(--color-success-border)', borderRadius: 'var(--radius-sm)', padding: '24px', textAlign: 'center' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-success)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                <Check size={20} />
              </div>
              <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-bold)', color: '#065f46', marginBottom: '4px' }}>
                Consultation Request Prepared
              </h4>
              <p style={{ color: '#047857', fontSize: 'var(--text-xs)', marginBottom: '16px' }}>
                Your email client is opened with the scheduled appointment parameters ready to send.
              </p>
              <button
                type="button"
                className="btn-primary-purple"
                style={{ fontSize: 'var(--text-xs)', padding: '8px 18px' }}
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group-item">
                <label className="form-label" htmlFor="consult-name">Full Name *</label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  className="form-input"
                  placeholder="Your Name"
                  value={consultData.name}
                  onChange={(e) => setConsultData({ ...consultData, name: e.target.value })}
                />
              </div>

              <div className="consult-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group-item">
                  <label className="form-label" htmlFor="consult-email">Email Address *</label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="name@company.com"
                    value={consultData.email}
                    onChange={(e) => setConsultData({ ...consultData, email: e.target.value })}
                  />
                </div>
                <div className="form-group-item">
                  <label className="form-label" htmlFor="consult-phone">Phone / WhatsApp</label>
                  <input
                    id="consult-phone"
                    type="text"
                    className="form-input"
                    placeholder="+234..."
                    value={consultData.phone}
                    onChange={(e) => setConsultData({ ...consultData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="consult-form-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '12px' }}>
                <div className="form-group-item">
                  <label className="form-label" htmlFor="consult-topic">Discussion Topic</label>
                  <select
                    id="consult-topic"
                    className="form-input"
                    value={consultData.topic}
                    onChange={(e) => setConsultData({ ...consultData, topic: e.target.value })}
                  >
                    <option value="Power BI Dashboard Architecture">Power BI Dashboard Architecture</option>
                    <option value="SQL Data Extraction & Pipelines">SQL Data Extraction &amp; Pipelines</option>
                    <option value="Accounting & Financial Reconciliation">Accounting &amp; Financial Reconciliation</option>
                    <option value="Virtual Assistance & Support">Virtual Assistance &amp; Support</option>
                  </select>
                </div>
                <div className="form-group-item">
                  <label className="form-label" htmlFor="consult-date">Preferred Date</label>
                  <input
                    id="consult-date"
                    type="date"
                    className="form-input"
                    value={consultData.preferredDate}
                    onChange={(e) => setConsultData({ ...consultData, preferredDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group-item">
                <label className="form-label" htmlFor="consult-notes">Brief Project Context</label>
                <textarea
                  id="consult-notes"
                  className="form-textarea"
                  style={{ minHeight: '70px' }}
                  placeholder="Summarize datasets, current tools, or reporting deadlines..."
                  value={consultData.notes}
                  onChange={(e) => setConsultData({ ...consultData, notes: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-purple"
                style={{ width: '100%', padding: '12px' }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-icon" aria-hidden="true"></span>
                    <span>Scheduling Consultation...</span>
                  </>
                ) : (
                  <span>Confirm Consultation Request</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
