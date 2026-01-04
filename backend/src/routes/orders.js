const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /api/orders - Place a new order
router.post('/', async (req, res, next) => {
  try {
    const { productName, quantity, buyerName, deliveryAddress } = req.body;

    // Validate required fields
    if (!productName || !quantity || !buyerName || !deliveryAddress) {
      return res.status(400).json({ 
        error: 'Missing required fields: productName, quantity, buyerName, deliveryAddress' 
      });
    }

    // Validate quantity
    if (quantity <= 0 || !Number.isInteger(Number(quantity))) {
      return res.status(400).json({ 
        error: 'Quantity must be a positive integer' 
      });
    }

    // Check if product exists
    const product = await Product.getProductByName(productName);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Create order
    const order = await Order.createOrder({
      productName,
      quantity: Number(quantity),
      buyerName,
      deliveryAddress
    });

    res.status(201).json({
      orderId: order.orderId,
      status: order.status
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/orders/:orderId - Get order status by ID
router.get('/:orderId', async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await Order.getOrderById(orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({
      orderId: order.id,
      productName: order.product_name,
      quantity: order.quantity,
      buyerName: order.buyer_name,
      deliveryAddress: order.delivery_address,
      status: order.status,
      createdAt: order.created_at
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;


