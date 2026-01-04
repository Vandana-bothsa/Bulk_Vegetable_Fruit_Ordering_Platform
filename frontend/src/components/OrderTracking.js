import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getOrderStatus } from '../services/api';
import '../styles/App.css';

function OrderTracking() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('orderId') || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const orderIdParam = searchParams.get('orderId');
    if (orderIdParam) {
      setOrderId(orderIdParam);
      fetchOrder(orderIdParam);
    }
  }, [searchParams]);

  const fetchOrder = async (id) => {
    if (!id.trim()) {
      setError('Please enter an Order ID');
      return;
    }

    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const data = await getOrderStatus(id);
      setOrder(data);
    } catch (err) {
      setError(err.message);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchOrder(orderId);
  };

  return (
    <div className="container">
      <h1>Track Your Order</h1>
      <div className="navigation">
        <Link to="/" className="nav-link">Catalog</Link>
        <Link to="/order" className="nav-link">Place Order</Link>
        <Link to="/admin" className="nav-link admin-link">Admin</Link>
        <Link to="/admin/db" className="nav-link admin-link">Database Manager</Link>
      </div>

      <form onSubmit={handleSubmit} className="track-form">
        <div className="form-group">
          <label htmlFor="orderId">Order ID</label>
          <input
            type="text"
            id="orderId"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter your Order ID"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Loading...' : 'Track Order'}
        </button>
      </form>

      {error && <div className="error">Error: {error}</div>}

      {order && (
        <div className="order-details">
          <h2>Order Details</h2>
          <div className="detail-row">
            <strong>Order ID:</strong> {order.orderId}
          </div>
          <div className="detail-row">
            <strong>Product:</strong> {order.productName}
          </div>
          <div className="detail-row">
            <strong>Quantity:</strong> {order.quantity}
          </div>
          <div className="detail-row">
            <strong>Buyer Name:</strong> {order.buyerName}
          </div>
          <div className="detail-row">
            <strong>Delivery Address:</strong> {order.deliveryAddress}
          </div>
          <div className="detail-row">
            <strong>Status:</strong> 
            <span className={`status status-${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>
          {order.createdAt && (
            <div className="detail-row">
              <strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default OrderTracking;

