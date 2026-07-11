export const COMPANY_NAME = "Apex Textures & Finishes";
export const PHONE_DISPLAY = "+91 84459 26789";
export const PHONE_DIAL = "+918445926789";
export const WHATSAPP_DISPLAY = "+91 84459 26789";
export const WHATSAPP_LINK = "https://wa.me/918445926789?text=Hi!%20I'm%20interested%20in%20your%20wall%20texture%20designs.";
export const EMAIL = "mohsakibm@yahoo.com";
export const ADDRESS = "Village Islamnagar Saharanpur UP Uttar Pradesh";
export const MAP_EMBED = "https://maps.app.goo.gl/Ey3Jm6gfj936SXCP8";

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/apextextures",
  facebook: "https://facebook.com/apextextures",
  pinterest: "https://pinterest.com/apextextures"
};

// API base URL: local dev → localhost; Vercel/production → VITE_API_URL or same origin
const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const productionApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '');
export const API_BASE_URL = isDev
  ? 'http://localhost:5050'
  : (productionApiUrl || window.location.origin);
export const API_URL = `${API_BASE_URL}/api`;
export const UPLOADS_URL = `${API_BASE_URL}/uploads`;
export const STATIC_IMAGES_URL = `/textures`; // For fallback public folder images

export const GALLERY_TEXTURES = [
  {
    _id: 'cloudinary-gallery-01',
    title: 'Premium Wall Texture Finish',
    description: 'Completed decorative wall texture work from our recent project gallery.',
    category: 'Designer',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791505/WhatsApp_Image_2026-07-11_at_23.06.03_2_v4z6pi.jpg'
  },
  {
    _id: 'cloudinary-gallery-02',
    title: 'Luxury Interior Texture',
    description: 'Elegant texture application for a refined interior wall finish.',
    category: 'Designer',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791505/WhatsApp_Image_2026-07-11_at_23.06.03_xoodpu.jpg'
  },
  {
    _id: 'cloudinary-gallery-03',
    title: 'Decorative Feature Wall',
    description: 'Feature wall texture with a premium handcrafted finish.',
    category: 'Designer',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791505/WhatsApp_Image_2026-07-11_at_23.06.04_ss7fcl.jpg'
  },
  {
    _id: 'cloudinary-gallery-04',
    title: 'Modern Texture Paint',
    description: 'Modern wall texture paint work for residential and commercial interiors.',
    category: 'Metallic',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791504/WhatsApp_Image_2026-07-11_at_23.05.59_fwhbk6.jpg'
  },
  {
    _id: 'cloudinary-gallery-05',
    title: 'Soft Sheen Texture',
    description: 'Smooth decorative wall finish with a soft premium sheen.',
    category: 'Metallic',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791504/WhatsApp_Image_2026-07-11_at_23.06.00_auc0rv.jpg'
  },
  {
    _id: 'cloudinary-gallery-06',
    title: 'Custom Interior Finish',
    description: 'Custom interior wall texture designed to complement the room lighting.',
    category: 'Designer',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791504/WhatsApp_Image_2026-07-11_at_23.06.03_1_exp4ao.jpg'
  },
  {
    _id: 'cloudinary-gallery-07',
    title: 'Stone Inspired Texture',
    description: 'Stone-inspired decorative finish with natural visual depth.',
    category: 'Stone',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791504/WhatsApp_Image_2026-07-11_at_23.05.58_s34ynk.jpg'
  },
  {
    _id: 'cloudinary-gallery-08',
    title: 'Classic Texture Wall',
    description: 'Classic wall texture application with a clean finished surface.',
    category: 'Marble',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.56_wirhry.jpg'
  },
  {
    _id: 'cloudinary-gallery-09',
    title: 'Designer Room Texture',
    description: 'Designer texture finish suitable for living rooms, bedrooms, and feature areas.',
    category: 'Designer',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.57_2_oz5b4i.jpg'
  },
  {
    _id: 'cloudinary-gallery-10',
    title: 'Premium Surface Detail',
    description: 'Detailed decorative texture work with a premium surface effect.',
    category: 'Stone',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.57_1_ns9nka.jpg'
  },
  {
    _id: 'cloudinary-gallery-11',
    title: 'Elegant Texture Finish',
    description: 'Elegant handcrafted wall texture for a polished interior look.',
    category: 'Marble',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.57_pyfnvl.jpg'
  },
  {
    _id: 'cloudinary-gallery-12',
    title: 'Exterior Texture Coating',
    description: 'Durable texture coating suitable for exterior and facade surfaces.',
    category: 'Exterior',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.56_2_smutjw.jpg'
  },
  {
    _id: 'cloudinary-gallery-13',
    title: 'Signature Wall Finish',
    description: 'Signature Apex Textures finish for a rich decorative wall surface.',
    category: 'Exterior',
    imageUrl: 'https://res.cloudinary.com/dqvbzaqwx/image/upload/v1783791503/WhatsApp_Image_2026-07-11_at_23.05.56_1_rlh8g5.jpg'
  }
];

/** Resolve texture image paths: Cloudinary URL, /uploads/, or /textures/ fallback */
export function resolveImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/uploads/')) {
    return `${UPLOADS_URL}/${path.split('/').pop()}`;
  }
  return path;
}
