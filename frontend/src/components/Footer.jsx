import React from 'react';
import { Link } from 'react-router-dom';
import { Paintbrush, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_DIAL, EMAIL, ADDRESS, WHATSAPP_LINK, SOCIAL_LINKS } from '../constants';

const InstagramIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container footer-grid">
        {/* Brand Info */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Paintbrush className="logo-icon" size={24} />
            <span>{COMPANY_NAME}</span>
          </Link>
          <p className="footer-desc">
            Transforming interior and exterior walls with premium texture paints, luxury stone plaster, and customized designer finishes. Experience craftsmanship that speaks.
          </p>
          <div className="footer-socials">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon size={20} />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle size={20} fill="currentColor" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Texture Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/admin">Admin Panel</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <ul>
            <li><Link to="/services">Wall Texture Work</Link></li>
            <li><Link to="/services">Texture Painting</Link></li>
            <li><Link to="/services">Decorative Wall Finishes</Link></li>
            <li><Link to="/services">Interior Texture Design</Link></li>
            <li><Link to="/services">Exterior Texture Coating</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul className="contact-list">
            <li>
              <MapPin size={20} className="contact-icon" />
              <span>{ADDRESS}</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <a href={`tel:${PHONE_DIAL}`}>{PHONE_DISPLAY}</a>
            </li>
            <li>
              <MessageCircle size={18} className="contact-icon" fill="currentColor" />
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</p>
          <p>Designed with elegance for premium walls.</p>
        </div>
      </div>
    </footer>
  );
}
