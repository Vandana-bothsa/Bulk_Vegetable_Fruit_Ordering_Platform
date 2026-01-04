import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrders, updateOrderStatus } from '../services/api';
import '../styles/App.css';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState({});

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllOrders();
      setOrders(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdating(prev => ({ ...prev, [orderId]: true }));
    try {
      await updateOrderStatus(orderId, newStatus);
      // Refresh orders list
      await fetchOrders();
    } catch (err) {
      alert(`Error updating order: ${err.message}`);
    } finally {
      setUpdating(prev => ({ ...prev, [orderId]: false }));
    }
  };

  if (loading) {
    return <div className="container">Loading orders...</div>;
  }

  return (
    <div className="container">
      <h1>Admin - Order Management</h1>
      <div className="navigation">
        <Link to="/" className="nav-link">Catalog</Link>
        <Link to="/order" className="nav-link">Place Order</Link>
        <Link to="/track" className="nav-link">Track Order</Link>
        <Link to="/admin/db" className="nav-link admin-link">Database Manager</Link>
      </div>

      {error && <div className="error">Error: {error}</div>}

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <div className="table-container">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Buyer Name</th>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Delivery Address</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId}>
                  <td>{order.orderId}</td>
                  <td>{order.buyerName}</td>
                  <td>{order.productName}</td>
                  <td>{order.quantity}</td>
                  <td>{order.deliveryAddress}</td>
                  <td>
                    <span className={`status status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {order.status === 'Pending' ? (
                      <button
                        onClick={() => handleStatusUpdate(order.orderId, 'Delivered')}
                        className="btn btn-small"
                        disabled={updating[order.orderId]}
                      >
                        {updating[order.orderId] ? 'Updating...' : 'Mark as Delivered'}
                      </button>
                    ) : (
                      <span className="completed">Delivered</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;

