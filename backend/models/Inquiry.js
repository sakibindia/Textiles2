const mongoose = require('mongoose');
const { createModelProxy } = require('./dbHelper');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['New', 'Read', 'Replied'],
    default: 'New'
  }
}, { timestamps: true });

module.exports = createModelProxy('Inquiry', inquirySchema);
