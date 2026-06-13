const mongoose = require('mongoose');
const { createModelProxy } = require('./dbHelper');

const textureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Marble', 'Stone', 'Metallic', 'Designer', 'Exterior'],
    trim: true
  },
  imageUrl: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = createModelProxy('Texture', textureSchema);
