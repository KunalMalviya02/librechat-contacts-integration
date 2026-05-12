const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  role: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  notes: {
    type: String,
  },
  // To support arbitrary dynamic attributes (Industry, Location, Funding Stage, etc.)
  // We use a Map of Strings, which allows indexing and flexible queries.
  attributes: {
    type: Map,
    of: String,
    default: {},
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

// Create a compound text index to allow efficient text searching across 1M+ contacts
// This will enable the AI retrieval system and UI search to quickly find contacts
// based on name, company, role, or arbitrary string content.
contactSchema.index({
  name: 'text',
  company: 'text',
  role: 'text',
  notes: 'text',
  'attributes.$**': 'text', // Index all dynamic attributes for text search
}, {
  weights: {
    name: 10,
    company: 8,
    role: 5,
    'attributes.$**': 3,
    notes: 1,
  },
  name: 'ContactTextIndex'
});

// Additional indexes for common filtering
contactSchema.index({ company: 1 });
contactSchema.index({ created_at: -1 });

const Contact = mongoose.model('Contact', contactSchema);

module.exports = Contact;
