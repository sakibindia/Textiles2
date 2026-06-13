import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Star, Shield, Award, Sparkles, Send, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_DIAL, WHATSAPP_LINK, API_URL, UPLOADS_URL } from '../constants';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: '' });
  const [featuredTextures, setFeaturedTextures] = useState([]);

  // Load preview textures
  useEffect(() => {
    fetch(`${API_URL}/textures`)
      .then(res => {
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('Invalid textures response');
        setFeaturedTextures(data.slice(0, 3));
      })
      .catch(err => {
        console.warn('API error, using local fallback textures:', err);
        // Fallback mock textures in case backend is not yet started or has no data
        setFeaturedTextures([
          {
            _id: '1',
            title: "Venetian Gold Marble",
            description: "A luxury white marble plaster finish with delicate gold and grey veining.",
            category: "Marble",
            imageUrl: "/textures/marble_texture.png"
          },
          {
            _id: '2',
            title: "Rustic Travertine",
            description: "Earthy natural travertine stone plaster work with a rugged, rustic feel.",
            category: "Stone",
            imageUrl: "/textures/stone_texture.png"
          },
          {
            _id: '3',
            title: "Rose Gold Metallic",
            description: "Shimmering copper and rose gold texture paint with a highly reflective surface.",
            category: "Metallic",
            imageUrl: "/textures/metallic_texture.png"
          }
        ]);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setSubmitStatus({ loading: false, success: false, error: 'Please fill out Name, Phone, and Message.' });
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

  // Helper to format image path
  const getImagePath = (path) => {
    if (path.startsWith('/uploads/')) {
      return `${UPLOADS_URL}/${path.split('/').pop()}`;
    }
    return path;
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="hero-subtitle">Premium Wall Textures & Finishes</span>
          <h1>Give Your Walls An <span>Artist's Touch</span></h1>
          <p>We craft custom wall textures, luxurious stone plasters, metallic shimmers, and decorative interior-exterior paints that elevate your lifestyle.</p>
          <div className="hero-btns">
            <a href={`tel:${PHONE_DIAL}`} className="btn btn-primary">
              <Phone size={18} />
              <span>Call Now ({PHONE_DISPLAY})</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={18} fill="currentColor" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Short About Section */}
      <section className="home-about">
        <div className="container grid-2">
          <div className="about-img-frame">
            <img src="/textures/designer_texture.png" alt="Designer stucco wall application" className="about-img-main" />
            <div className="experience-badge">
              <span className="badge-num">10+</span>
              <span className="badge-text">Years of Excellence</span>
            </div>
          </div>
          <div className="about-text-content">
            <span className="text-gold uppercase tracking-1">Who We Are</span>
            <h2>We Turn Ordinary Walls Into <span>Masterpieces</span></h2>
            <div className="divider" style={{ margin: '1rem 0' }}></div>
            <p className="lead-text">
              At {COMPANY_NAME}, we believe walls are empty canvases waiting to tell a story. We specialize in high-end, premium decorative wall finish coatings.
            </p>
            <p>
              Whether it is the reflective sheen of Venetian Marble, the rugged grace of natural stone, or the luxury shimmer of metallic paints, our skilled artisans use top-grade materials to deliver flawless quality and long-lasting durability.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <CheckCircle size={20} className="text-gold" />
                <span>Expert Artisans & Craftsmen</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={20} className="text-gold" />
                <span>Premium Quality Paint Materials</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={20} className="text-gold" />
                <span>100% Customer Satisfaction Guaranteed</span>
              </div>
            </div>
            <Link to="/about" className="btn btn-secondary" style={{ marginTop: '1.5rem' }}>Read More About Us</Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Gallery Section */}
      <section className="home-gallery bg-dark-sec">
        <div className="container">
          <div className="section-header">
            <h2>Featured <span>Wall Textures</span></h2>
            <div className="divider"></div>
            <p>Explore some of our most requested wall paint textures and custom interior plaster designs.</p>
          </div>
          <div className="grid-3">
            {featuredTextures.map((texture) => (
              <div key={texture._id} className="glass-panel texture-card">
                <div className="texture-card-img-wrap">
                  <img src={getImagePath(texture.imageUrl)} alt={texture.title} className="texture-card-img" />
                  <span className="texture-card-category">{texture.category}</span>
                </div>
                <div className="texture-card-info">
                  <h3>{texture.title}</h3>
                  <p>{texture.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="center-btn-wrap" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/gallery" className="btn btn-primary">View Full Portfolio Gallery</Link>
          </div>
        </div>
      </section>

      {/* 4. Core Services Section */}
      <section className="home-services">
        <div className="container">
          <div className="section-header">
            <h2>Our Custom <span>Wall Finishes</span></h2>
            <div className="divider"></div>
            <p>We deliver an array of high-end texture applications for residential, commercial, interior, and exterior spaces.</p>
          </div>
          <div className="grid-3">
            <div className="glass-panel service-card-home">
              <div className="service-icon-wrap"><Sparkles className="gold-icon" size={32} /></div>
              <h3>Wall Texture Work</h3>
              <p>Premium tactile plaster works customized according to your lighting and furnishing elements.</p>
            </div>
            <div className="glass-panel service-card-home">
              <div className="service-icon-wrap"><Award className="gold-icon" size={32} /></div>
              <h3>Texture Painting</h3>
              <p>Specialized coat painting including metallic dust, pearlescent shimmer, and sand texture finishes.</p>
            </div>
            <div className="glass-panel service-card-home">
              <div className="service-icon-wrap"><Shield className="gold-icon" size={32} /></div>
              <h3>Exterior Stucco & Grit</h3>
              <p>Weatherproof, highly robust grit and stucco finishes engineered to withstand heavy elements.</p>
            </div>
          </div>
          <div className="center-btn-wrap" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-secondary">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* 5. Reviews / Testimonials Section */}
      <section className="home-reviews bg-dark-sec">
        <div className="container">
          <div className="section-header">
            <h2>What Our <span>Clients Say</span></h2>
            <div className="divider"></div>
            <p>Read testimonials from satisfied clients who upgraded their homes and commercial spaces with us.</p>
          </div>
          <div className="grid-3">
            <div className="glass-panel review-card">
              <div className="stars-wrap">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
              </div>
              <p className="review-text">"The Venetian gold marble finish in our living room looks absolutely incredible. Guests always ask us about the texture paint. Incredible craftsmanship!"</p>
              <div className="review-author">
                <span className="author-name">Rohan Sharma</span>
                <span className="author-loc">Homeowner, Mumbai</span>
              </div>
            </div>
            <div className="glass-panel review-card">
              <div className="stars-wrap">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
              </div>
              <p className="review-text">"Outstanding work on our commercial office facade. The exterior rough grit finish is waterproof, durable, and gives a very sophisticated look."</p>
              <div className="review-author">
                <span className="author-name">Anita Desai</span>
                <span className="author-loc">Architect, Design Studio</span>
              </div>
            </div>
            <div className="glass-panel review-card">
              <div className="stars-wrap">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
              </div>
              <p className="review-text">"Apex Textures did our metallic wall paint job in record time. Prompt response on WhatsApp, quick estimate, and pristine site cleanup!"</p>
              <div className="review-author">
                <span className="author-name">Vikram Malhotra</span>
                <span className="author-loc">Villa Owner, Pune</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lead Contact Form Section */}
      <section className="home-contact-form">
        <div className="container grid-2">
          <div className="contact-form-intro">
            <span className="text-gold uppercase tracking-1">Get Free Quote</span>
            <h2>Ready To Upgrade <span>Your Space?</span></h2>
            <div className="divider" style={{ margin: '1rem 0' }}></div>
            <p>Fill out the inquiry form and our technical wall designer will get in touch with you shortly to schedule a site inspection and catalog demo.</p>
            <div className="quick-stats-form">
              <div className="stat-form-item">
                <h4 className="text-gold">Free Estimate</h4>
                <p>No obligation layout sizing & pricing</p>
              </div>
              <div className="stat-form-item">
                <h4 className="text-gold">Catalog Demo</h4>
                <p>Physical sample mockups at your site</p>
              </div>
            </div>
          </div>
          
          <div className="glass-panel contact-card-form">
            {submitStatus.success ? (
              <div className="form-success-message">
                <CheckCircle size={64} className="success-icon-check" />
                <h3>Inquiry Submitted!</h3>
                <p>Thank you for reaching out. Our team will contact you shortly on your phone number.</p>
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
                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp *</label>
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
                </div>
                <div className="form-group">
                  <label htmlFor="message">Wall Requirements *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="4" 
                    className="form-control" 
                    placeholder="Describe your project (e.g. living room wall texture, paint area size, metallic/stone finish type)"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                {submitStatus.error && <p className="form-error-text" style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{submitStatus.error}</p>}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitStatus.loading}>
                  <Send size={18} />
                  <span>{submitStatus.loading ? 'Submitting...' : 'Send Inquiry Request'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
