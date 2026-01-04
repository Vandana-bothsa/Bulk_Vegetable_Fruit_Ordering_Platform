import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductCatalog from './components/ProductCatalog';
import OrderForm from './components/OrderForm';
import OrderTracking from './components/OrderTracking';
import AdminOrders from './components/AdminOrders';
import DatabaseManager from './components/DatabaseManager';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/track" element={<OrderTracking />} />
          <Route path="/admin" element={<AdminOrders />} />
          <Route path="/admin/db" element={<DatabaseManager />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
