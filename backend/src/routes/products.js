const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products - Get all products
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
});

module.exports = router;


