import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import '../styles/App.css';

function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading products...</div>;
  }

  if (error) {
    return <div className="container error">Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Vegetable & Fruit Catalog</h1>
      <div className="navigation">
        <Link to="/order" className="nav-link">Place Order</Link>
        <Link to="/track" className="nav-link">Track Order</Link>
        <Link to="/admin" className="nav-link admin-link">Admin</Link>
        <Link to="/admin/db" className="nav-link admin-link">Database Manager</Link>
      </div>
      
      <div className="product-grid">
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <p className="price">₹{product.price_per_unit.toFixed(2)} per unit</p>
              <Link to={`/order?product=${encodeURIComponent(product.name)}`} className="btn">
                Order Now
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductCatalog;

