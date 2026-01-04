import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProductsAdmin, getAllOrders, deleteProduct, deleteOrder } from '../services/api';
import '../styles/App.css';

function DatabaseManager() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
  const [deleting, setDeleting] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch products and orders separately to handle errors better
      try {
        const productsData = await getAllProductsAdmin();
        setProducts(productsData);
      } catch (productErr) {
        console.error('Error fetching products:', productErr);
        setError(`Error fetching products: ${productErr.message}`);
      }

      try {
        const ordersData = await getAllOrders();
        // Orders are already in the correct format from the API (orderId, productName, etc.)
        setOrders(ordersData);
      } catch (orderErr) {
        console.error('Error fetching orders:', orderErr);
        if (!error) {
          setError(`Error fetching orders: ${orderErr.message}`);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setDeleting(prev => ({ ...prev, [`product-${productId}`]: true }));
    try {
      await deleteProduct(productId);
      await fetchData(); // Refresh data
    } catch (err) {
      alert(`Error deleting product: ${err.message}`);
    } finally {
      setDeleting(prev => ({ ...prev, [`product-${productId}`]: false }));
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }

    setDeleting(prev => ({ ...prev, [`order-${orderId}`]: true }));
    try {
      await deleteOrder(orderId);
      await fetchData(); // Refresh data
    } catch (err) {
      alert(`Error deleting order: ${err.message}`);
    } finally {
      setDeleting(prev => ({ ...prev, [`order-${orderId}`]: false }));
    }
  };

  if (loading) {
    return <div className="container">Loading database...</div>;
  }

  return (
    <div className="container">
      <h1>Database Manager</h1>
      <div className="navigation">
        <Link to="/" className="nav-link">Catalog</Link>
        <Link to="/order" className="nav-link">Place Order</Link>
        <Link to="/track" className="nav-link">Track Order</Link>
        <Link to="/admin" className="nav-link">Admin Orders</Link>
      </div>

      {error && <div className="error">Error: {error}</div>}

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products ({products.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders ({orders.length})
        </button>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="table-container">
          <h2>Products</h2>
          {products.length === 0 ? (
            <p>No products found</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Price per Unit (₹)</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>₹{product.price_per_unit.toFixed(2)}</td>
                    <td>{new Date(product.created_at).toLocaleString()}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="btn btn-small btn-danger"
                        disabled={deleting[`product-${product.id}`]}
                      >
                        {deleting[`product-${product.id}`] ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="table-container">
          <h2>Orders</h2>
          {orders.length === 0 ? (
            <p>No orders found</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Buyer Name</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Delivery Address</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.orderId}>
                    <td className="order-id-cell">{order.orderId}</td>
                    <td>{order.buyerName}</td>
                    <td>{order.productName}</td>
                    <td>{order.quantity}</td>
                    <td>{order.deliveryAddress}</td>
                    <td>
                      <span className={`status status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleString()}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteOrder(order.orderId)}
                        className="btn btn-small btn-danger"
                        disabled={deleting[`order-${order.orderId}`]}
                      >
                        {deleting[`order-${order.orderId}`] ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default DatabaseManager;

