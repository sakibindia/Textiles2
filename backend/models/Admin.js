const mongoose = require('mongoose');
const { createModelProxy } = require('./dbHelper');

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = createModelProxy('Admin', adminSchema);
