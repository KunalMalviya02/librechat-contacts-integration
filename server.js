require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const contactsRouter = require('./api/server/routes/contacts');

const app = express();

app.use(cors());
app.use(express.json());

// Ensure /tmp directory exists for multer uploads (especially on Windows)
if (!fs.existsSync('/tmp')) {
  try {
    fs.mkdirSync('/tmp', { recursive: true });
  } catch (err) {
    console.error('Could not create /tmp directory. CSV uploads might fail.', err);
  }
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/librechat_contacts_test')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Mount the routes we created
app.use('/api/contacts', contactsRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend API Server running on http://localhost:${PORT}`);
});
