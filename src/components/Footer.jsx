import React from 'react';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand">
            <h4>Chinaza Blessing</h4>
            <p style={{ maxWidth: '360px', lineHeight: 1.6, fontSize: 'var(--text-sm)', color: 'rgba(255, 255, 255, 0.75)' }}>
              Accounting graduate with practical experience in Data Analytics using Power BI, SQL, Excel, and Python. Delivering verified dashboards, data models, and financial reports.
            </p>
            <div style={{ marginTop: '14px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="tool-chip" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>Power BI</span>
              <span className="tool-chip" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>PostgreSQL</span>
              <span className="tool-chip" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>Excel DAX</span>
              <span className="tool-chip" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>Python</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-nav-col">
            <h5>Sections</h5>
            <ul>
              <li><a href="#home">Overview</a></li>
              <li><a href="#workflow">Methodology</a></li>
              <li><a href="#services">Capabilities</a></li>
              <li><a href="#projects">Case Studies</a></li>
              <li><a href="#experience">Career History</a></li>
              <li><a href="#skills">Competency Matrix</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="footer-nav-col">
            <h5>Contact Information</h5>
            <ul>
              <li>
                <a href={`tel:${personal.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Phone size={13} color="var(--color-accent)" /> {personal.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${personal.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Mail size={13} color="var(--color-accent)" /> {personal.email}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-sm)' }}>
                <MapPin size={13} color="var(--color-accent)" /> {personal.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom-row">
          <div>
            &copy; {new Date().getFullYear()} Nwaozuzu Chinaza Blessing. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-secondary-subtle"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.15)' }}
          >
            Back to Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
