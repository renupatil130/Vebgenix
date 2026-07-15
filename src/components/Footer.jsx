import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="section-container" style={{ borderTop: '1px solid var(--glass-border)' }}>
      <div className="footer-cta">
        <h2 className="footer-cta-title" style={{ color: 'var(--text-color)' }}>Ready to Start?</h2>
        <p style={{ color: 'var(--subheading-color)', marginBottom: '32px' }}>Book a no-obligation discovery call. We will assess your requirements and outline a realistic plan.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
          <a href="#contact" style={{ display: 'inline-block', padding: '16px 32px', backgroundColor: 'var(--text-color)', color: 'var(--bg-color)', borderRadius: '30px', fontWeight: '500', textDecoration: 'none', fontSize: '16px', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>Book a Consultation</a>
          <a href="https://wa.me/918217315239" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 32px', backgroundColor: 'rgba(37, 211, 102, 0.1)', border: '1px solid rgba(37, 211, 102, 0.2)', color: '#25D366', borderRadius: '30px', fontWeight: '500', textDecoration: 'none', fontSize: '16px', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.backgroundColor = 'rgba(37, 211, 102, 0.15)'; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.backgroundColor = 'rgba(37, 211, 102, 0.1)'; }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.13-1.347a9.922 9.922 0 0 0 4.877 1.28c5.508 0 9.99-4.478 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.925 9.925 0 0 0 12.012 2zm5.726 14.124c-.252.712-1.461 1.305-2.014 1.386-.485.071-1.116.128-3.238-.752-2.714-1.124-4.46-3.888-4.595-4.068-.136-.18-1.093-1.455-1.093-2.776 0-1.321.688-1.97.933-2.228.244-.258.533-.324.71-.324h.505c.162 0 .38-.061.595.463.22.535.75 1.824.815 1.955.066.13.11.284.022.463-.088.18-.133.292-.266.447-.134.155-.28.347-.399.466-.133.13-.272.273-.117.538.155.263.689 1.135 1.477 1.834.982.873 1.81 1.144 2.065 1.272.253.13.402.109.55-.062.15-.17.643-.75.815-.99.172-.24.343-.2.58-.112.235.088 1.492.702 1.75.83.257.13.428.196.49.303.061.108.061.622-.191 1.334z"/>
            </svg>
            <span>WhatsApp Us</span>
          </a>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="mailto:contact@vebgenix.com" style={{ color: 'var(--subheading-color)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--subheading-color)'}>contact@vebgenix.com</a>
          <span style={{ color: 'var(--glass-border)', fontSize: '14px' }}>•</span>
          <a href="tel:+918217315239" style={{ color: 'var(--subheading-color)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--subheading-color)'}>+91 82173 15239</a>
        </div>
      </div>
      
      <div className="grid-4 footer-links-grid">
        <div className="footer-brand-section">
          <div style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', color: 'var(--text-color)' }}>Vebgenix</div>
          <p style={{ color: 'var(--subheading-color)', lineHeight: '1.5', maxWidth: '400px', marginBottom: '16px' }}>
            Custom software, ERP systems, dashboards, and digital products for businesses that need more than off-the-shelf solutions.
          </p>
          <p style={{ color: 'var(--subheading-color)', lineHeight: '1.5', maxWidth: '400px', marginBottom: '24px', fontSize: '14px' }}>
            Proudly recognized as the best website, software, and app developers serving Davangere, Chitradurga, Shivamogga, and surrounding regions.
          </p>
          <div style={{ color: 'var(--text-color)', fontWeight: '500' }}>Build Smarter Digital Systems.</div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="tel:+918217315239" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--subheading-color)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--subheading-color)'}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              +91 82173 15239
            </a>
            <span style={{ color: 'var(--glass-border)' }}>|</span>
            <a href="https://wa.me/918217315239" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#25D366', textDecoration: 'none', fontSize: '14px', opacity: 0.9, transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.target.style.opacity = '1'} onMouseLeave={(e) => e.target.style.opacity = '0.9'}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.13-1.347a9.922 9.922 0 0 0 4.877 1.28c5.508 0 9.99-4.478 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.925 9.925 0 0 0 12.012 2zm5.726 14.124c-.252.712-1.461 1.305-2.014 1.386-.485.071-1.116.128-3.238-.752-2.714-1.124-4.46-3.888-4.595-4.068-.136-.18-1.093-1.455-1.093-2.776 0-1.321.688-1.97.933-2.228.244-.258.533-.324.71-.324h.505c.162 0 .38-.061.595.463.22.535.75 1.824.815 1.955.066.13.11.284.022.463-.088.18-.133.292-.266.447-.134.155-.28.347-.399.466-.133.13-.272.273-.117.538.155.263.689 1.135 1.477 1.834.982.873 1.81 1.144 2.065 1.272.253.13.402.109.55-.062.15-.17.643-.75.815-.99.172-.24.343-.2.58-.112.235.088 1.492.702 1.75.83.257.13.428.196.49.303.061.108.061.622-.191 1.334z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
        
        <div>
          <h4 style={{ fontSize: '14px', color: 'var(--subheading-color)', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px' }}>Services</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><a href="#" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>Web Development</a></li>
            <li><a href="#" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>ERP Systems</a></li>
            <li><a href="#" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>CRM & Automation</a></li>
            <li><a href="#" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>UI/UX Design</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '14px', color: 'var(--subheading-color)', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px' }}>Company</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><a href="#about" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>About</a></li>
            <li><a href="#process" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>Process</a></li>
            <li><a href="#work" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>Work</a></li>
            <li><a href="#contact" style={{ color: 'var(--text-color)', opacity: 0.8, textDecoration: 'none', fontSize: '15px' }}>Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div>© 2026 Vebgenix. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }}></div>
          All Systems Operational
        </div>
      </div>
    </footer>
  );
};

export default Footer;
