import React, { useState } from 'react';
import Button from './Button';
import './Contact.css';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formProps = Object.fromEntries(formData);

    // We add a subject line automatically
    formProps._subject = `New Project Enquiry from ${formProps.name}`;
    try {
      const response = await fetch("http://localhost:3001/api/contact", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formProps)
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        e.target.reset(); // Clear the form
      } else {
        alert("Failed to send enquiry. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <section id="contact" className="section-container">
      <div className="glass-card grid-2 contact-grid">
        <div>
          <span className="label-text reveal">Start Your Project</span>
          <h2 className="section-heading gradient-text reveal delay-1 contact-heading">Let's Build<br />Something Real.</h2>
          <p className="section-subheading reveal delay-2">Tell us about your business and what you need to build. We will respond with a scoping call invitation within one business day.</p>

          <div className="contact-info-item">
            <div>
              <span className="contact-info-title">Email</span>
              <a href="mailto:contact@vebgenix.com" className="contact-info-link">
                <div className="contact-info-value">contact@vebgenix.com</div>
              </a>
            </div>
            <div>
              <span className="contact-info-title">Phone</span>
              <a href="tel:+918217315239" className="contact-info-link">
                <div className="contact-info-value">+91 82173 15239</div>
              </a>
            </div>
            <div>
              <span className="contact-info-title">WhatsApp</span>
              <a href="https://wa.me/918217315239" target="_blank" rel="noopener noreferrer" className="contact-info-link whatsapp-link">
                <div className="contact-info-value" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>+91 82173 15239</span>
                  <svg className="whatsapp-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.13-1.347a9.922 9.922 0 0 0 4.877 1.28c5.508 0 9.99-4.478 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.925 9.925 0 0 0 12.012 2zm5.726 14.124c-.252.712-1.461 1.305-2.014 1.386-.485.071-1.116.128-3.238-.752-2.714-1.124-4.46-3.888-4.595-4.068-.136-.18-1.093-1.455-1.093-2.776 0-1.321.688-1.97.933-2.228.244-.258.533-.324.71-.324h.505c.162 0 .38-.061.595.463.22.535.75 1.824.815 1.955.066.13.11.284.022.463-.088.18-.133.292-.266.447-.134.155-.28.347-.399.466-.133.13-.272.273-.117.538.155.263.689 1.135 1.477 1.834.982.873 1.81 1.144 2.065 1.272.253.13.402.109.55-.062.15-.17.643-.75.815-.99.172-.24.343-.2.58-.112.235.088 1.492.702 1.75.83.257.13.428.196.49.303.061.108.061.622-.191 1.334z"/>
                  </svg>
                </div>
              </a>
            </div>
            <div>
              <span className="contact-info-title">Website</span>
              <a href="https://vebgenix.com" target="_blank" rel="noopener noreferrer" className="contact-info-link">
                <div className="contact-info-value">vebgenix.com</div>
              </a>
            </div>
            <div className="contact-meta-grid">
              <div>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--subheading-color)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Response Time</span>
                <div style={{ fontSize: '15px', color: 'var(--text-color)', opacity: 0.8 }}>Within 1 business day</div>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--subheading-color)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>NDA</span>
                <div style={{ fontSize: '15px', color: 'var(--text-color)', opacity: 0.8 }}>Signed before discussion</div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="reveal active" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: '24px' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '2px solid var(--text-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', color: 'var(--text-color)' }}>✓</div>
              <h3 style={{ fontSize: '32px', fontWeight: '500', color: 'var(--text-color)' }}>Enquiry Received</h3>
              <p style={{ color: 'var(--subheading-color)', lineHeight: '1.6' }}>Thank you. Our team will review your details and reach out via email within one business day to schedule a scoping call.</p>
              <Button variant="navbar" onClick={() => setSubmitted(false)}>Send Another</Button>
            </div>
          ) : (
            <>
              <h3 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '40px', color: 'var(--text-color)' }}>Project Enquiry</h3>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="contact-input-group">
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--subheading-color)', marginBottom: '12px' }}>Name *</label>
                    <input required name="name" type="text" placeholder="Your full name" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--label-border)', borderRadius: '12px', color: 'var(--text-color)', fontSize: '15px', outline: 'none', transition: 'border-color 0.3s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--label-border)'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--subheading-color)', marginBottom: '12px' }}>Email *</label>
                    <input required name="email" type="email" placeholder="your@email.com" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--label-border)', borderRadius: '12px', color: 'var(--text-color)', fontSize: '15px', outline: 'none', transition: 'border-color 0.3s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--label-border)'} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--subheading-color)', marginBottom: '12px' }}>Company</label>
                  <input type="text" name="company" placeholder="Company or organisation" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--label-border)', borderRadius: '12px', color: 'var(--text-color)', fontSize: '15px', outline: 'none', transition: 'border-color 0.3s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--label-border)'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--subheading-color)', marginBottom: '12px' }}>Project Type</label>
                  <select name="type" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--label-border)', borderRadius: '12px', color: 'var(--text-color)', fontSize: '15px', outline: 'none', appearance: 'none', transition: 'border-color 0.3s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--label-border)'}>
                    <option value="">Select a service</option>
                    <option value="web">Custom Web Development</option>
                    <option value="erp">ERP & Business Systems</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--subheading-color)', marginBottom: '12px' }}>Tell us about your project *</label>
                  <textarea required name="details" placeholder="Describe what you need built, current challenges, and any relevant details..." rows="5" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--label-border)', borderRadius: '12px', color: 'var(--text-color)', fontSize: '15px', outline: 'none', resize: 'vertical', transition: 'border-color 0.3s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-color)'} onBlur={(e) => e.target.style.borderColor = 'var(--label-border)'}></textarea>
                </div>
                <div style={{ marginTop: '24px' }}>
                  <Button variant="cta" type="submit">Send Enquiry</Button>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--subheading-color)', marginTop: '16px', lineHeight: '1.5' }}>We review all enquiries carefully and sign NDAs before any in-depth technical discussion.</p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
