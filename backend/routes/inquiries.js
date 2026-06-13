const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Inquiry = require('../models/Inquiry');

// @route   POST api/inquiries
// @desc    Submit a contact inquiry (public)
// @access  Public
router.post('/', async (req, res) => {
  const { name, phone, email, message } = req.body;

  try {
    if (!name || !phone || !message) {
      return res.status(400).json({ message: 'Name, phone, and message are required' });
    }

    const newInquiry = new Inquiry({
      name,
      phone,
      email,
      message
    });

    const savedInquiry = await newInquiry.save();
    res.status(201).json(savedInquiry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to submit inquiry' });
  }
});

// @route   GET api/inquiries
// @desc    Get all inquiries (admin only)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to retrieve inquiries' });
  }
});

// @route   PUT api/inquiries/:id
// @desc    Update inquiry status (admin only)
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { status } = req.body;

  try {
    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true }
    );

    if (!updatedInquiry) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }

    res.json(updatedInquiry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update inquiry' });
  }
});

// @route   DELETE api/inquiries/:id
// @desc    Delete an inquiry (admin only)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedInquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deletedInquiry) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }
    res.json({ message: 'Inquiry deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete inquiry' });
  }
});

module.exports = router;
