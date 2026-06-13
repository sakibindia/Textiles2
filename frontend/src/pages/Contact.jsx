import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle, Clock } from 'lucide-react';
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_DIAL, EMAIL, ADDRESS, WHATSAPP_DISPLAY, WHATSAPP_LINK, MAP_EMBED, API_URL } from '../constants';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setSubmitStatus({ loading: false, success: false, error: 'Please enter Name, Phone, and Message.' });
      return;
    }

    setSubmitStatus({ loading: true, success: false, error: '' });

    try {
      const response = await fetch(`${API_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus({ loading: false, success: true, error: '' });
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        const errData = await response.json();
        throw new Error(errData.message || 'Submission failed');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus({ loading: false, success: false, error: err.message || 'Failed to submit inquiry. Please try again.' });
    }
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header-banner">
        <div className="banner-overlay"></div>
        <div className="container header-banner-content">
          <h1>Contact <span>Us</span></h1>
          <p>Get in touch with us today for a free on-site catalog consultation and wall measurement estimate.</p>
        </div>
      </section>

      {/* Contact Grid Info */}
      <section className="contact-details-section">
        <div className="container grid-2">
          {/* Contact Details Card */}
          <div className="contact-info-cards-wrap">
            <span className="text-gold uppercase tracking-1">Get In Touch</span>
            <h2>We Are Here To Help</h2>
            <div className="divider" style={{ margin: '1rem 0' }}></div>
            <p className="lead-text" style={{ marginBottom: '2rem' }}>
              Whether you are renovating a single room or planning texture finishes for a multi-story building, we provide prompt estimations and craftsmanship.
            </p>

            <div className="contact-item-detail glass-panel">
              <div className="contact-detail-icon-box"><Phone size={20} /></div>
              <div>
                <h4>Call Mobile</h4>
                <a href={`tel:${PHONE_DIAL}`} className="contact-link">{PHONE_DISPLAY}</a>
              </div>
            </div>

            <div className="contact-item-detail glass-panel">
              <div className="contact-detail-icon-box" style={{ background: 'rgba(37, 211, 102, 0.15)', color: 'var(--accent-whatsapp)' }}><MessageCircle size={20} fill="currentColor" /></div>
              <div>
                <h4>Chat WhatsApp</h4>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="contact-link">{WHATSAPP_DISPLAY}</a>
              </div>
            </div>

            <div className="contact-item-detail glass-panel">
              <div className="contact-detail-icon-box"><Mail size={20} /></div>
              <div>
                <h4>Email ID</h4>
                <a href={`mailto:${EMAIL}`} className="contact-link">{EMAIL}</a>
              </div>
            </div>

            <div className="contact-item-detail glass-panel">
              <div className="contact-detail-icon-box"><MapPin size={20} /></div>
              <div>
                <h4>Business Address</h4>
                <p className="contact-text-address">{ADDRESS}</p>
              </div>
            </div>

            <div className="contact-item-detail glass-panel">
              <div className="contact-detail-icon-box"><Clock size={20} /></div>
              <div>
                <h4>Working Hours</h4>
                <p className="contact-text-address">Mon - Sat: 9:00 AM - 7:00 PM (Sunday Closed)</p>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="glass-panel contact-form-card-main">
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Send Us A <span>Message</span></h3>
            
            {submitStatus.success ? (
              <div className="form-success-message">
                <CheckCircle size={64} className="success-icon-check" />
                <h3>Inquiry Submitted!</h3>
                <p>Thank you for reaching out. We have logged your request and our supervisor will call you shortly.</p>
                <button className="btn btn-secondary" onClick={() => setSubmitStatus({ ...submitStatus, success: false })}>Submit Another Request</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="form-control" 
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    className="form-control" 
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="form-control" 
                    placeholder="e.g. name@mail.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Project Description *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    className="form-control" 
                    placeholder="Briefly describe the walls (interior/exterior, size, design type requested)..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                {submitStatus.error && <p className="form-error-text" style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{submitStatus.error}</p>}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitStatus.loading}>
                  <Send size={18} />
                  <span>{submitStatus.loading ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps Embedding */}
      <section className="google-map-section" style={{ padding: 0 }}>
        <div className="map-iframe-container" style={{ width: '100%', height: '450px', position: 'relative' }}>
          <iframe 
            src={MAP_EMBED} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title={`${COMPANY_NAME} Office Location`}
          ></iframe>
        </div>
      </section>
    </div>
  );
}
