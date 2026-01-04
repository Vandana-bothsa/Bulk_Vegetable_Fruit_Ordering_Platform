const db = require('../config/database');
const { randomUUID } = require('crypto');

const Order = {
  // Create a new order
  createOrder(orderData) {
    return new Promise((resolve, reject) => {
      const orderId = randomUUID();
      const { productName, quantity, buyerName, deliveryAddress } = orderData;

      db.run(
        `INSERT INTO orders (id, product_name, quantity, buyer_name, delivery_address, status)
         VALUES (?, ?, ?, ?, ?, 'Pending')`,
        [orderId, productName, quantity, buyerName, deliveryAddress],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              orderId,
              productName,
              quantity,
              buyerName,
              deliveryAddress,
              status: 'Pending'
            });
          }
        }
      );
    });
  },

  // Get order by ID
  getOrderById(orderId) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  // Get all orders
  getAllOrders() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  },

  // Update order status
  updateOrderStatus(orderId, status) {
    return new Promise((resolve, reject) => {
      // Validate status
      if (status !== 'Pending' && status !== 'Delivered') {
        reject(new Error('Invalid status. Must be "Pending" or "Delivered"'));
        return;
      }

      db.run(
        `UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [status, orderId],
        function(err) {
          if (err) {
            reject(err);
          } else {
            if (this.changes === 0) {
              reject(new Error('Order not found'));
            } else {
              resolve({ orderId, status });
            }
          }
        }
      );
    });
  },

  // Delete order by ID
  deleteOrder(orderId) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM orders WHERE id = ?', [orderId], function(err) {
        if (err) {
          reject(err);
        } else {
          if (this.changes === 0) {
            reject(new Error('Order not found'));
          } else {
            resolve({ orderId, deleted: true });
          }
        }
      });
    });
  }
};

module.exports = Order;

