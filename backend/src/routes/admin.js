const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

// GET /api/admin/orders - Get all orders
router.get('/orders', async (req, res, next) => {
  try {
    const orders = await Order.getAllOrders();
    res.json(orders.map(order => ({
      orderId: order.id,
      productName: order.product_name,
      quantity: order.quantity,
      buyerName: order.buyer_name,
      deliveryAddress: order.delivery_address,
      status: order.status,
      createdAt: order.created_at,
      updatedAt: order.updated_at
    })));
  } catch (error) {
    next(error);
  }
});

// PUT /api/admin/orders/:orderId - Update order status
router.put('/orders/:orderId', async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    // Check if order exists
    const existingOrder = await Order.getOrderById(orderId);
    if (!existingOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Update order status
    const updated = await Order.updateOrderStatus(orderId, status);

    res.json({
      message: 'Order status updated successfully',
      orderId: updated.orderId,
      status: updated.status
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/admin/products - Get all products
router.get('/products', async (req, res, next) => {
  try {
    const products = await Product.getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/admin/orders/:orderId - Delete order
router.delete('/orders/:orderId', async (req, res, next) => {
  try {
    const { orderId } = req.params;
    await Order.deleteOrder(orderId);
    res.json({ message: 'Order deleted successfully', orderId });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/admin/products/:id - Delete product
router.delete('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await Product.deleteProduct(id);
    res.json({ message: 'Product deleted successfully', id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

