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

/** Resolve texture image paths: Cloudinary URL, /uploads/, or /textures/ fallback */
export function resolveImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/uploads/')) {
    return `${UPLOADS_URL}/${path.split('/').pop()}`;
  }
  return path;
}
