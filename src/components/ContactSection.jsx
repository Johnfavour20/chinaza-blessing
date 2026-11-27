import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  Check, 
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const { personal } = portfolioData;
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Power BI Dashboard Development',
    message: ''
  });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}: ${formData.service}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nProject Scope:\n${formData.message}`);
      window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`, '_blank');
    }, 750);
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">
        <div className="contact-layout-grid">
          {/* Left Column: Direct Contact Info */}
          <div className="contact-info-col">
            <span className="hero-badge-clean" style={{ marginBottom: '14px' }}>
              Direct Contact
            </span>

            <h2>Inquire About Data and Analytics Projects</h2>
            <p>
              Available for full-time roles, contract reporting projects, Power BI dashboard implementations, and relational database analysis.
            </p>

            <div className="contact-method-cards">
              {/* Phone */}
              <div className="contact-card-item">
                <div className="contact-icon-bubble">
                  <Phone size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="contact-detail-title">Telephone</div>
                  <a href={`tel:${personal.phone}`} className="contact-detail-value">
                    {personal.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn-secondary-subtle"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
                  onClick={() => handleCopy(personal.phone, 'phone')}
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? <Check size={12} color="var(--color-accent)" /> : <Copy size={12} />}
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Email */}
              <div className="contact-card-item">
                <div className="contact-icon-bubble">
                  <Mail size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="contact-detail-title">Electronic Mail</div>
                  <a href={`mailto:${personal.email}`} className="contact-detail-value">
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn-secondary-subtle"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
                  onClick={() => handleCopy(personal.email, 'email')}
                  title="Copy Email Address"
                >
                  {copiedField === 'email' ? <Check size={12} color="var(--color-accent)" /> : <Copy size={12} />}
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Location */}
              <div className="contact-card-item">
                <div className="contact-icon-bubble">
                  <MapPin size={16} />
                </div>
                <div>
                  <div className="contact-detail-title">Location</div>
                  <div className="contact-detail-value">
                    {personal.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <a 
              href={personal.whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-white-pill"
            >
              <MessageSquare size={15} color="var(--color-primary-800)" />
              Message on WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="contact-form-panel">
            <h3 className="form-header-title">Send Project Inquiry</h3>
            <p className="form-header-sub">
              Submit your requirements below for prompt direct response.
            </p>

            {formSubmitted ? (
              <div style={{ background: 'var(--color-success-bg)', border: '1px solid var(--color-success-border)', borderRadius: 'var(--radius-sm)', padding: '24px', textAlign: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-success)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                  <Check size={20} />
                </div>
                <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-bold)', color: '#065f46', marginBottom: '4px' }}>
                  Inquiry Dispatched
                </h4>
                <p style={{ color: '#047857', fontSize: 'var(--text-xs)', marginBottom: '16px' }}>
                  Your email client has been prepared with your project details addressed directly to Chinaza.
                </p>
                <button
                  type="button"
                  className="btn-primary-purple"
                  style={{ fontSize: 'var(--text-xs)', padding: '8px 18px' }}
                  onClick={() => setFormSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group-item">
                  <label className="form-label" htmlFor="user-name">Full Name *</label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. Samuel Ade"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-label" htmlFor="user-email">Email Address *</label>
                  <input
                    id="user-email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="e.g. samuel@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-label" htmlFor="service-select">Analytical Focus</label>
                  <select
                    id="service-select"
                    className="form-input"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="Power BI Dashboard Development">Power BI Dashboard Development</option>
                    <option value="SQL Queries & Database Modeling">SQL Queries &amp; Database Modeling</option>
                    <option value="Financial & KPI Reporting">Financial &amp; KPI Reporting</option>
                    <option value="Data Cleaning & Validation">Data Cleaning &amp; Validation</option>
                    <option value="Virtual Assistance & Executive Support">Virtual Assistance &amp; Executive Support</option>
                  </select>
                </div>

                <div className="form-group-item">
                  <label className="form-label" htmlFor="user-message">Scope &amp; Objectives</label>
                  <textarea
                    id="user-message"
                    className="form-textarea"
                    placeholder="Outline your dataset source, KPI targets, or reporting goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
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
                      <span>Preparing Inquiry...</span>
                    </>
                  ) : (
                    <span>Submit Inquiry</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
