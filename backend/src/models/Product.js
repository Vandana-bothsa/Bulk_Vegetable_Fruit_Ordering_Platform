const db = require('../config/database');

const Product = {
  // Get all products
  getAllProducts() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM products ORDER BY name', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  },

  // Get product by name
  getProductByName(name) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM products WHERE name = ?', [name], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  // Delete product by ID
  deleteProduct(id) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM products WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
        } else {
          if (this.changes === 0) {
            reject(new Error('Product not found'));
          } else {
            resolve({ id, deleted: true });
          }
        }
      });
    });
  }
};

module.exports = Product;

