// models/ProductModel.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  image: {
    type: String,
    required: false
  },
  description: {
    type: String,
    required: false
  },
  countInStock: {
    type: Number,
    required: true,
    default: 0
  }
}, {
  timestamps: true // This adds createdAt and updatedAt fields automatically
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;   