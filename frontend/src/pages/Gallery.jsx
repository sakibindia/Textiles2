import { useMemo, useState, useEffect, useRef } from 'react';
import { Maximize2, X, AlertCircle } from 'lucide-react';
import { GALLERY_TEXTURES, resolveImageUrl } from '../constants';

const CATEGORIES = ['All', 'Marble', 'Stone', 'Metallic', 'Designer', 'Exterior'];

export default function Gallery() {
  const [textures] = useState(GALLERY_TEXTURES);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTexture, setSelectedTexture] = useState(null);

  const dialogRef = useRef(null);

  const filteredTextures = useMemo(() => {
    if (activeCategory === 'All') {
      return textures;
    }
    return textures.filter(t => t.category === activeCategory);
  }, [activeCategory, textures]);

  // Open Lightbox
  const openLightbox = (texture) => {
    setSelectedTexture(texture);
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  };

  // Close Lightbox
  const closeLightbox = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    setSelectedTexture(null);
  };

  // Setup click outside fallback for older browsers without native closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event) => {
      // Ignore click if closedBy is supported natively
      if ('closedBy' in HTMLDialogElement.prototype) return;
      
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      if (!isDialogContent) {
        closeLightbox();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [selectedTexture]);

  // Helper to format image path
  const getImagePath = resolveImageUrl;

  return (
    <div className="gallery-page">
      {/* Page Header */}
      <section className="page-header-banner">
        <div className="banner-overlay"></div>
        <div className="container header-banner-content">
          <h1>Wall Texture <span>Gallery</span></h1>
          <p>Browse through our collection of premium wall textures, stucco paint finishes, and facade designs.</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section-main">
        <div className="container">
          {/* Category Filters */}
          <div className="category-filters-container">
            {CATEGORIES.map(category => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {filteredTextures.length === 0 ? (
            <div className="gallery-empty-state glass-panel">
              <AlertCircle size={48} className="text-gold" />
              <h3>No Textures Found</h3>
              <p>There are currently no textures listed under the "{activeCategory}" category.</p>
            </div>
          ) : (
            <div className="grid-3 gallery-grid">
              {filteredTextures.map(texture => (
                <div key={texture._id} className="glass-panel gallery-item-card" onClick={() => openLightbox(texture)}>
                  <div className="gallery-img-wrap">
                    <img 
                      src={getImagePath(texture.imageUrl)} 
                      alt={texture.title} 
                      className="gallery-grid-img" 
                      loading="lazy" 
                    />
                    <div className="gallery-hover-overlay">
                      <Maximize2 size={24} className="zoom-icon-hover" />
                      <span>Zoom View</span>
                    </div>
                  </div>
                  <div className="gallery-item-info">
                    <span className="gallery-item-category">{texture.category}</span>
                    <h3>{texture.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Dialog Overlay */}
      <dialog 
        ref={dialogRef} 
        id="galleryLightbox" 
        className="lightbox"
        closedby="any" 
        aria-labelledby="lightboxTitle"
      >
        {selectedTexture && (
          <div className="lightbox-content">
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={18} />
              <span>Close</span>
            </button>
            <img 
              src={getImagePath(selectedTexture.imageUrl)} 
              alt={selectedTexture.title} 
              className="lightbox-img" 
            />
            <div className="lightbox-caption">
              <h3 id="lightboxTitle">{selectedTexture.title}</h3>
              <p>{selectedTexture.description || `${selectedTexture.category} wall texture finish.`}</p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
