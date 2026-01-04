import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { getProducts, placeOrder } from '../services/api';
import '../styles/App.css';

function OrderForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    productName: '',
    quantity: '',
    buyerName: '',
    deliveryAddress: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    fetchProducts();
    // Pre-fill product name from URL query parameter
    const productParam = searchParams.get('product');
    if (productParam) {
      setFormData(prev => ({ ...prev, productName: productParam }));
    }
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validation
    if (!formData.productName || !formData.quantity || !formData.buyerName || !formData.deliveryAddress) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    if (parseInt(formData.quantity) <= 0) {
      setError('Quantity must be greater than 0');
      setLoading(false);
      return;
    }

    try {
      const result = await placeOrder(formData);
      setOrderId(result.orderId);
      setOrderPlaced(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="container">
        <div className="success-message">
          <h2>Order Placed Successfully!</h2>
          <p><strong>Order ID:</strong> {orderId}</p>
          <p>Your order status is: <strong>Pending</strong></p>
          <div className="button-group">
            <button onClick={() => navigate(`/track?orderId=${orderId}`)} className="btn">
              Track Order
            </button>
            <button onClick={() => navigate('/')} className="btn btn-secondary">
              Back to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Place an Order</h1>
      <div className="navigation">
        <Link to="/" className="nav-link">Catalog</Link>
        <Link to="/track" className="nav-link">Track Order</Link>
        <Link to="/admin" className="nav-link admin-link">Admin</Link>
        <Link to="/admin/db" className="nav-link admin-link">Database Manager</Link>
      </div>

      <form onSubmit={handleSubmit} className="order-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name *</label>
          <select
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            required
          >
            <option value="">Select a product</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name} - ₹{product.price_per_unit.toFixed(2)}/unit
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="buyerName">Buyer Name *</label>
          <input
            type="text"
            id="buyerName"
            name="buyerName"
            value={formData.buyerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="deliveryAddress">Delivery Address *</label>
          <textarea
            id="deliveryAddress"
            name="deliveryAddress"
            value={formData.deliveryAddress}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}

export default OrderForm;

