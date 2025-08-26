// routes/productRoutes.js

// 1. Import Express and the Product model
const express = require('express');
const Product = require('../models/ProductModel'); // Import the Product blueprint we just made

// 2. Create a router
const router = express.Router();

// 3. ROUTE: GET ALL PRODUCTS
// This will handle GET requests to http://localhost:5000/api/products
router.get('/', async (req, res) => {
  try {
    // Find all products in the database
    const products = await Product.find({});
    // Send them back as JSON
    res.json(products);
  } catch (error) {
    // If something goes wrong, send an error message
    res.status(500).json({ message: error.message });
  }
});

// 4. ROUTE: GET A SINGLE PRODUCT BY ID
// This will handle GET requests to http://localhost:5000/api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Export the router so we can use it in server.js
module.exports = router;
// routes/productRoutes.js

// ... (your existing GET routes code here) ...

// 6. ROUTE: CREATE A NEW PRODUCT
// This will handle POST requests to http://localhost:5000/api/products
router.post('/', async (req, res) => {
  try {
    // Create a new product using the data from the request body
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      image: req.body.image,
      description: req.body.description,
      countInStock: req.body.countInStock
    });

    // Save the product to the database
    const createdProduct = await product.save();
    
    // Send back the created product with a 201 status (created)
    res.status(201).json(createdProduct);
    
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 7. Export the router
module.exports = router;