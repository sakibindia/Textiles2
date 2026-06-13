import React from 'react';
import { Sparkles, Award, Shield, Palette, Layers, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, WHATSAPP_LINK } from '../constants';

export default function Services() {
  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header-banner">
        <div className="banner-overlay"></div>
        <div className="container header-banner-content">
          <h1>Our Premium <span>Services</span></h1>
          <p>We provide a comprehensive range of interior and exterior wall texture solutions tailored for homes, offices, and villas.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="services-list-section">
        <div className="container grid-2">
          {/* Service 1 */}
          <div className="glass-panel service-detail-card">
            <div className="service-detail-icon"><Layers size={28} className="text-gold" /></div>
            <h2>Wall Texture Work</h2>
            <p>Our custom wall texture work involves physical plaster sculpting using state-of-the-art trowels, sponges, and rollers. We build bespoke patterns like rustic brick, raw concrete, or vintage stucco that create a 3D depth on your focal walls.</p>
            <ul className="service-bullet-list">
              <li><CheckCircle size={16} className="text-gold" /> <span>Perfect for living room TV backdrops and bedroom headboard walls</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Hides small wall cracks and uneven plaster spots</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Sealed with acrylic glaze to protect against dust buildup</span></li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="glass-panel service-detail-card">
            <div className="service-detail-icon"><Palette size={28} className="text-gold" /></div>
            <h2>Texture Painting</h2>
            <p>Specialized paints infused with high-quality metallic dust, copper filings, or pearlescent mica chips. When light strikes these painted walls, it creates a subtle shimmering reflection, shifting in tone as you move around the room.</p>
            <ul className="service-bullet-list">
              <li><CheckCircle size={16} className="text-gold" /> <span>Available in Gold, Rose Gold, Bronze, Copper, and Silver tones</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Durable, wipeable finish that stands up to minor scuffs</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Can be customized with horizontal, vertical, or cross-trowel strokes</span></li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="glass-panel service-detail-card">
            <div className="service-detail-icon"><Sparkles size={28} className="text-gold" /></div>
            <h2>Decorative Wall Finishes</h2>
            <p>For lovers of classic luxury, we apply traditional Venetian stucco, lime washes, and micro-cement coatings. Venetian plaster consists of multiple thin layers of burnished lime plaster, drying into a glassy, smooth, marble-like surface.</p>
            <ul className="service-bullet-list">
              <li><CheckCircle size={16} className="text-gold" /> <span>Venetian plaster gives a highly polished, premium mirror reflection</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Lime Wash provides a matte, chalky, ancient Italian villa aesthetic</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Eco-friendly, breathable, and naturally resistant to mold and mildew</span></li>
            </ul>
          </div>

          {/* Service 4 */}
          <div className="glass-panel service-detail-card">
            <div className="service-detail-icon"><Shield size={28} className="text-gold" /></div>
            <h2>Exterior Texture Coating</h2>
            <p>Exterior walls suffer from harsh sunlight, rain, and pollution. We apply high-grit elastomeric coatings, rough stucco, and grit textures that act as a protective armor on building facades, keeping them beautiful and waterproof for years.</p>
            <ul className="service-bullet-list">
              <li><CheckCircle size={16} className="text-gold" /> <span>Elastomeric properties bridge cracks and adapt to thermal shifts</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Water-repellent, anti-algae, and anti-fungal formulations</span></li>
              <li><CheckCircle size={16} className="text-gold" /> <span>Gives facades a rich, earthy, premium architectural character</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta bg-dark-sec">
        <div className="container text-center-cta">
          <h2>Looking For A Customized Wall Design?</h2>
          <p>We work with architects, home planners, and directly with owners to create unique color mixtures and troweling textures. Let's discuss your custom project.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            <span>Discuss Custom Project</span>
          </a>
        </div>
      </section>
    </div>
  );
}
