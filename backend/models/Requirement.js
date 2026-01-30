const mongoose = require('mongoose');

const RequirementSchema = new mongoose.Schema({
  crop: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'kg' },
  price: { type: Number },
  distributor: { type: String },
  location: { type: String },
  image: { type: String },
  status: { type: String, enum: ['Active','Inactive'], default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Requirement', RequirementSchema);
