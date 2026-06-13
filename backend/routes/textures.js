const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const Texture = require('../models/Texture');

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only images (jpg, jpeg, png, webp) are allowed'));
    }
  }
});

// @route   GET api/textures
// @desc    Get all textures (public)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};
    if (category) {
      query.category = category;
    }
    const textures = await Texture.find(query).sort({ createdAt: -1 });
    res.json(textures);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to retrieve textures' });
  }
});

// @route   POST api/textures
// @desc    Create a new texture (admin only, with image upload)
// @access  Private
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: 'Title and category are required' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image file' });
    }

    // Image URL is set relative to our static express mount: e.g. /uploads/filename.jpg
    const imageUrl = `/uploads/${req.file.filename}`;

    const newTexture = new Texture({
      title,
      description,
      category,
      imageUrl
    });

    const savedTexture = await newTexture.save();
    res.status(201).json(savedTexture);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Failed to create texture' });
  }
});

// @route   PUT api/textures/:id
// @desc    Update texture info (admin only, does not replace image unless specified)
// @access  Private
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, description, category } = req.body;
    let updateFields = { title, description, category };

    const texture = await Texture.findById(req.params.id);
    if (!texture) {
      return res.status(404).json({ message: 'Texture not found' });
    }

    // If a new file is uploaded
    if (req.file) {
      // Delete old file if it exists and is local
      const oldFilename = texture.imageUrl.split('/').pop();
      const oldPath = path.join(__dirname, '../uploads', oldFilename);
      if (fs.existsSync(oldPath)) {
        try {
          fs.unlinkSync(oldPath);
        } catch (e) {
          console.error('Failed to delete old image file:', e);
        }
      }
      updateFields.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedTexture = await Texture.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true }
    );

    res.json(updatedTexture);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Failed to update texture' });
  }
});

// @route   DELETE api/textures/:id
// @desc    Delete a texture (admin only)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const texture = await Texture.findById(req.params.id);
    if (!texture) {
      return res.status(404).json({ message: 'Texture not found' });
    }

    // Delete file
    const filename = texture.imageUrl.split('/').pop();
    const filePath = path.join(__dirname, '../uploads', filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (e) {
        console.error('Failed to delete image file:', e);
      }
    }

    await Texture.findByIdAndDelete(req.params.id);
    res.json({ message: 'Texture deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete texture' });
  }
});

module.exports = router;
