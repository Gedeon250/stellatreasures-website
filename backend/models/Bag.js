const mongoose = require('mongoose');

const bagSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  brand: { 
    type: String, 
    required: true, 
    enum: ['chanel', 'hermes', 'louis-vuitton', 'dior', 'gucci', 'prada', 'other'] 
  },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  condition: {
    type: String,
    enum: ['excellent', 'very-good', 'good', 'fair'],
    required: true
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'reserved'],
    default: 'available'
  },
  images: [{
    url: String,
    publicId: String
  }],
  features: [{ type: String }],
  dimensions: {
    length: Number,
    height: Number,
    width: Number
  },
  material: { type: String },
  color: { type: String },
  year: { type: Number },
  authenticity: {
    type: String,
    enum: ['authentic', 'pending', 'replica'],
    default: 'pending'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

bagSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Bag', bagSchema);
