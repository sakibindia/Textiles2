import React from 'react';
import { Shield, Sparkles, UserCheck, HardHat, Hourglass, HelpCircle } from 'lucide-react';
import { COMPANY_NAME } from '../constants';

export default function About() {
  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header-banner">
        <div className="banner-overlay"></div>
        <div className="container header-banner-content">
          <h1>About <span>Our Company</span></h1>
          <p>We are a dedicated group of designers, paint artisans, and technicians creating premium wall plaster and texture experiences.</p>
        </div>
      </section>

      {/* Main Info */}
      <section className="about-details">
        <div className="container grid-2">
          <div className="about-details-content">
            <span className="text-gold uppercase tracking-1">Craftsmanship & Luxury</span>
            <h2>Who We Are</h2>
            <div className="divider" style={{ margin: '1rem 0' }}></div>
            <p className="lead-text">
              {COMPANY_NAME} was established with a singular mission: to elevate ordinary plastering and painting into an architectural art form.
            </p>
            <p>
              With over 10 years of hands-on experience, we have worked alongside leading architects, interior designers, and homeowners to deliver custom wall textures that reflect personal style and design layout. 
            </p>
            <p>
              From microcement floors to premium lime wash and gold metallic stencils, our crew is equipped with the tools, raw materials, and artisanal training to execute simple and complicated projects with absolute precision. We handle residential homes, commercial offices, and exterior facades.
            </p>
          </div>
          <div className="about-stats-panel glass-panel">
            <div className="about-stat-box">
              <span className="stat-num">10+</span>
              <span className="stat-lbl">Years Experience</span>
            </div>
            <div className="about-stat-box">
              <span className="stat-num">500+</span>
              <span className="stat-lbl">Projects Completed</span>
            </div>
            <div className="about-stat-box">
              <span className="stat-num">100%</span>
              <span className="stat-lbl">Quality Plaster</span>
            </div>
            <div className="about-stat-box">
              <span className="stat-num">5+</span>
              <span className="stat-lbl">Unique Categories</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why-us bg-dark-sec">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose <span>Us?</span></h2>
            <div className="divider"></div>
            <p>We combine experience, premium materials, and reliable service timelines to guarantee a seamless transformation of your walls.</p>
          </div>
          <div className="grid-3">
            <div className="glass-panel card-feature">
              <Sparkles className="text-gold" size={32} />
              <h3>Custom Artisanship</h3>
              <p>No two walls we create are identical. Every stroke is applied by hand by an experienced paint artist according to the room's lighting.</p>
            </div>
            <div className="glass-panel card-feature">
              <Shield className="text-gold" size={32} />
              <h3>Premium Materials Only</h3>
              <p>We source only high-grade imported lime plasters, dust-free texture sands, weatherproofing sealants, and non-toxic shimmers.</p>
            </div>
            <div className="glass-panel card-feature">
              <UserCheck className="text-gold" size={32} />
              <h3>Dedicated Supervision</h3>
              <p>A project supervisor remains on-site daily to manage surface preparation, verify quality metrics, and ensure clean handovers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="about-process">
        <div className="container">
          <div className="section-header">
            <h2>Our Seamless <span>Work Process</span></h2>
            <div className="divider"></div>
            <p>From initial inquiry to the final brush stroke, here is how we bring your wall designs to life.</p>
          </div>
          
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-num">1</div>
              <div className="step-content glass-panel">
                <h3>Inquiry & Discussion</h3>
                <p>You contact us via Call or WhatsApp. We discuss your general room layout, style preferences, and approximate sizing.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-num">2</div>
              <div className="step-content glass-panel">
                <h3>Site Inspection & Measurement</h3>
                <p>Our supervisor visits your site to measure the walls, analyze moisture and surface defects, and provide an accurate cost estimation.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-num">3</div>
              <div className="step-content glass-panel">
                <h3>Catalog & Sample Selection</h3>
                <p>We show you physical catalog samples to feel. You pick the exact shades, grit size, and gold/silver highlights.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-num">4</div>
              <div className="step-content glass-panel">
                <h3>Surface Preparation</h3>
                <p>Our workers cover furniture and floors, scrape loose paint, apply premium crack-fillers, primers, and levelers for a stable base.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-num">5</div>
              <div className="step-content glass-panel">
                <h3>Texture Painting & Plastering</h3>
                <p>Our skilled painters apply the base coats and trowel the textures layer by layer, crafting the selected design patterns.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-num">6</div>
              <div className="step-content glass-panel">
                <h3>Sealer Coat & Handover</h3>
                <p>We apply a protective dust-proof, moisture-resistant acrylic sealer coat, clean up the workspace, and hand over your gorgeous new walls.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
