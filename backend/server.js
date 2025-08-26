// server.js

// 1. Load environment variables (for our secret database password later)
require('dotenv').config();
const cors = require('cors');

// 2. Import Express AND Mongoose
const express = require('express');
const mongoose = require('mongoose'); // <-- THIS LINE WAS MISSING!

// Create an Express application
const app = express();
app.use(cors());

// 3. Middleware: This allows our server to understand JSON data
app.use(express.json());

// 4. CONNECT TO MONGODB DATABASE
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('✅ Connected to MongoDB Database!');
})
.catch((error) => {
  console.log('❌ Error connecting to MongoDB:', error.message);
});

// 5. Define a simple GET route for the homepage
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the BuyHive API!!! 🐝' });
});
// ... after this line:
app.use(express.json());

// ADD THIS LINE 👇 (right after the line above)
app.use('/api/products', require('./routes/productRoutes'));
// Add this with your other route imports
app.use('/api/auth', require('./routes/authRoutes'));
// ... the rest of your server.js code stays the same

// 6. Define the PORT for the server to listen on
const PORT = process.env.PORT || 5000;

// 7. Start the server
app.listen(PORT, () => {
  console.log(`🎉 Server is running on http://localhost:${PORT}`);
});