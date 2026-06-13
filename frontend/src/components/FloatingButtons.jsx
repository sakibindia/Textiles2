import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_DIAL } from '../constants';

export default function FloatingButtons() {
  return (
    <div className="floating-actions">
      {/* WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank" 
        rel="noopener noreferrer" 
        className="float-btn float-wa"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" />
      </a>
      
      {/* Call Button (Mobile Only via CSS) */}
      <a 
        href={`tel:${PHONE_DIAL}`} 
        className="float-btn float-call"
        aria-label="Call Now"
      >
        <Phone size={24} fill="currentColor" />
      </a>
    </div>
  );
}
