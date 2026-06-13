import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Paintbrush } from 'lucide-react';
import { COMPANY_NAME, PHONE_DIAL, WHATSAPP_LINK } from '../constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Paintbrush className="logo-icon" size={24} />
          <span>{COMPANY_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About Us</Link>
          <Link to="/services" className={`nav-link ${isActive('/services') ? 'active' : ''}`}>Services</Link>
          <Link to="/gallery" className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}>Gallery</Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
          <Link to="/admin" className={`nav-link admin-link ${isActive('/admin') ? 'active' : ''}`}>Admin</Link>
        </nav>

        {/* Call and WhatsApp Desktop CTAs */}
        <div className="navbar-actions">
          <a href={`tel:${PHONE_DIAL}`} className="nav-btn btn-call" aria-label="Call Now">
            <Phone size={16} />
            <span>Call</span>
          </a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="nav-btn btn-wa" aria-label="WhatsApp Chat">
            <MessageCircle size={16} fill="currentColor" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Navigation Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
          <Link to="/about" className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`} onClick={closeMenu}>About Us</Link>
          <Link to="/services" className={`mobile-nav-link ${isActive('/services') ? 'active' : ''}`} onClick={closeMenu}>Services</Link>
          <Link to="/gallery" className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`} onClick={closeMenu}>Gallery</Link>
          <Link to="/contact" className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={closeMenu}>Contact</Link>
          <Link to="/admin" className={`mobile-nav-link admin-link ${isActive('/admin') ? 'active' : ''}`} onClick={closeMenu}>Admin Panel</Link>
          
          <div className="mobile-nav-actions">
            <a href={`tel:${PHONE_DIAL}`} className="btn btn-primary" onClick={closeMenu}>
              <Phone size={18} />
              <span>Call Us</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" onClick={closeMenu}>
              <MessageCircle size={18} fill="currentColor" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
