const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const fs = require('fs');
require('dotenv').config();

const Admin = require('./models/Admin');
const Texture = require('./models/Texture');
const { isCloudinaryConfigured } = require('./utils/cloudinary');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads folder
const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wall_textures';
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB.');
    seedAdmin();
    seedTextures();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('[SEED] Triggering mock file-based database seeding...');
    seedAdmin();
    seedTextures();
  });

// Mount Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/textures', require('./routes/textures'));
app.use('/api/inquiries', require('./routes/inquiries'));

// Serve React Frontend in Production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  // Direct any non-API page request to React's index.html
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend', 'dist', 'index.html'));
  });
} else {
  // Fallback Route for API in Dev
  app.get('/', (req, res) => {
    res.json({ message: 'Wall Textures API is running...' });
  });
}

// Seed Textures Logic
async function seedTextures() {
  try {
    const count = await Texture.countDocuments();
    if (count === 0) {
      const initialTextures = [
        {
          title: "Venetian Gold Marble",
          description: "A luxury white marble plaster finish with delicate gold and grey veining, providing a polished and elegant look.",
          category: "Marble",
          imageUrl: "/uploads/marble_texture.png"
        },
        {
          title: "Rustic Travertine",
          description: "Earthy natural travertine stone plaster work with a rugged, rustic feel and beautiful micro-detailed slate tones.",
          category: "Stone",
          imageUrl: "/uploads/stone_texture.png"
        },
        {
          title: "Rose Gold Metallic Trowel",
          description: "Shimmering copper and rose gold texture paint with a highly reflective surface, troweled for a modern interior look.",
          category: "Metallic",
          imageUrl: "/uploads/metallic_texture.png"
        },
        {
          title: "Artistic Relief Stucco",
          description: "Sophisticated designer stucco trowel pattern featuring artistic organic relief textures and champagne accents.",
          category: "Designer",
          imageUrl: "/uploads/designer_texture.png"
        },
        {
          title: "Sand Grit Exterior Plaster",
          description: "Durable, weather-resistant rough grit architectural facade coating designed for premium houses and offices.",
          category: "Exterior",
          imageUrl: "/uploads/exterior_texture.png"
        }
      ];
      await Texture.insertMany(initialTextures);
      console.log("[SEED] Initial wall texture samples seeded.");
    } else {
      console.log("[SEED] Textures already exist, skipping seeding.");
    }
  } catch (err) {
    console.error("[SEED] Failed to seed textures:", err);
  }
}

// Admin Account Seeding Logic
async function seedAdmin() {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const defaultUser = process.env.ADMIN_DEFAULT_USER || 'admin';
      const defaultPass = process.env.ADMIN_DEFAULT_PASS || 'admin123';
      
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(defaultPass, salt);
      
      const newAdmin = new Admin({
        username: defaultUser,
        password: hashedPassword
      });
      
      await newAdmin.save();
      console.log(`[SEED] Default Admin account created: Username: ${defaultUser}, Password: ${defaultPass}`);
    } else {
      console.log('[SEED] Admin accounts already exist, skipping seeding.');
    }
  } catch (err) {
    console.error('[SEED] Failed to seed admin account:', err);
  }
}

// Start Server
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Image storage: ${isCloudinaryConfigured() ? 'Cloudinary' : 'Local /uploads folder'}`);
});
