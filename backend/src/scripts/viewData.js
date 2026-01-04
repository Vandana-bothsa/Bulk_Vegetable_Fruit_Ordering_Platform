const db = require('../config/database');

console.log('=== PRODUCTS TABLE ===\n');
db.all('SELECT * FROM products', (err, rows) => {
  if (err) {
    console.error('Error fetching products:', err.message);
  } else {
    if (rows.length === 0) {
      console.log('No products found.');
    } else {
      console.table(rows);
      console.log(`\nTotal products: ${rows.length}`);
    }
  }

  console.log('\n=== ORDERS TABLE ===\n');
  db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, orderRows) => {
    if (err) {
      console.error('Error fetching orders:', err.message);
    } else {
      if (orderRows.length === 0) {
        console.log('No orders found.');
      } else {
        console.table(orderRows);
        console.log(`\nTotal orders: ${orderRows.length}`);
      }
    }

    // Close database connection
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      } else {
        console.log('\nDatabase connection closed.');
      }
      process.exit(0);
    });
  });
});


