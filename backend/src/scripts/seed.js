const db = require('../config/database');

const products = [
  { name: 'Tomatoes', price_per_unit: 50.00 },
  { name: 'Potatoes', price_per_unit: 30.00 },
  { name: 'Onions', price_per_unit: 40.00 },
  { name: 'Carrots', price_per_unit: 60.00 },
  { name: 'Cabbage', price_per_unit: 25.00 },
  { name: 'Cauliflower', price_per_unit: 70.00 },
  { name: 'Peas', price_per_unit: 80.00 },
  { name: 'Beans', price_per_unit: 90.00 },
  { name: 'Spinach', price_per_unit: 35.00 },
  { name: 'Apples', price_per_unit: 120.00 },
  { name: 'Bananas', price_per_unit: 45.00 },
  { name: 'Oranges', price_per_unit: 65.00 },
  { name: 'Mangoes', price_per_unit: 150.00 },
  { name: 'Grapes', price_per_unit: 180.00 },
  { name: 'Pomegranates', price_per_unit: 200.00 }
];

async function seedDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run('BEGIN TRANSACTION');

      const stmt = db.prepare('INSERT OR IGNORE INTO products (name, price_per_unit) VALUES (?, ?)');
      
      products.forEach((product) => {
        stmt.run([product.name, product.price_per_unit], (err) => {
          if (err) {
            console.error(`Error inserting ${product.name}:`, err);
          }
        });
      });

      stmt.finalize((err) => {
        if (err) {
          db.run('ROLLBACK');
          reject(err);
        } else {
          db.run('COMMIT', (err) => {
            if (err) {
              reject(err);
            } else {
              console.log(`Successfully seeded ${products.length} products`);
              resolve();
            }
          });
        }
      });
    });
  });
}

// Run seed
seedDatabase()
  .then(() => {
    console.log('Database seeding completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  });


