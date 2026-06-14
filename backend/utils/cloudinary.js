const cloudinary = require('cloudinary').v2;

function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

function getPublicIdFromUrl(imageUrl) {
  if (!imageUrl || !imageUrl.includes('cloudinary.com')) return null;
  try {
    const afterUpload = imageUrl.split('/upload/')[1];
    if (!afterUpload) return null;
    const withoutVersion = afterUpload.replace(/^v\d+\//, '');
    return withoutVersion.replace(/\.[^/.]+$/, '');
  } catch {
    return null;
  }
}

async function uploadImage(file) {
  if (!isCloudinaryConfigured()) return null;

  const result = await cloudinary.uploader.upload(
    `data:${file.mimetype};base64,${file.buffer.toString('base64')}`,
    {
      folder: 'textiles/textures',
      resource_type: 'image'
    }
  );

  return result.secure_url;
}

async function deleteImage(imageUrl) {
  if (!isCloudinaryConfigured()) return;

  const publicId = getPublicIdFromUrl(imageUrl);
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error('Failed to delete Cloudinary image:', err.message);
  }
}

module.exports = {
  isCloudinaryConfigured,
  uploadImage,
  deleteImage,
  getPublicIdFromUrl
};
