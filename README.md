# Bulk Vegetable/Fruit Ordering Platform

A full-stack web application for bulk ordering vegetables and fruits. Buyers can browse products, place orders, and track their order status. Admins can view all orders and update their status.

## Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Plain CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing

## Features Implemented

### For Buyers
1. **Browse Vegetables/Fruits**
   - View product catalog with name and price per unit
   - Products displayed in a grid layout

2. **Place Orders**
   - Order form with fields:
     - Product name (dropdown selection)
     - Quantity
     - Buyer name
     - Delivery address
   - Orders are saved with unique Order ID
   - Default status: Pending

3. **Order Tracking**
   - Search order by Order ID
   - View order details and current status
   - Status values: Pending, Delivered

### For Admin
1. **Order Management**
   - View all placed orders in a table
   - Display order information:
     - Order ID
     - Buyer name
     - Product name
     - Quantity
     - Delivery address
     - Order status
   - Update order status from Pending to Delivered

## Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  price_per_unit REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  buyer_name TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Products
- `GET /api/products` - Get all products

### Orders
- `POST /api/orders` - Place a new order
  - Body: `{ productName, quantity, buyerName, deliveryAddress }`
  - Returns: `{ orderId, status: 'Pending' }`
- `GET /api/orders/:orderId` - Get order status by ID

### Admin
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:orderId` - Update order status
  - Body: `{ status: 'Delivered' }`

## Steps to Run Locally

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory (optional, defaults are provided):
   ```
   PORT=5000
   DATABASE_PATH=./database/orders.db
   ```

4. Seed the database with initial products:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file in the frontend directory to specify backend URL:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```
   If not set, it defaults to `http://localhost:5000/api`

4. Start the React development server:
   ```bash
   npm start
   ```

   The application will open in your browser at `http://localhost:3000`

### Using the Application

1. **Browse Products**: Navigate to the home page to see the product catalog
2. **Place Order**: Click "Place Order" or "Order Now" on any product, fill in the form, and submit
3. **Track Order**: Use "Track Order" link, enter your Order ID to view order status
4. **Admin Panel**: Navigate to `/admin` to view all orders and update their status

## Project Structure

```
react-project/
├── backend/
│   ├── src/
│   │   ├── server.js          # Express server entry point
│   │   ├── config/
│   │   │   └── database.js    # SQLite database setup
│   │   ├── models/
│   │   │   ├── Product.js     # Product model/queries
│   │   │   └── Order.js       # Order model/queries
│   │   ├── routes/
│   │   │   ├── products.js    # Product routes
│   │   │   ├── orders.js      # Order routes (buyer)
│   │   │   └── admin.js       # Admin routes
│   │   ├── middleware/
│   │   │   └── errorHandler.js # Error handling middleware
│   │   └── scripts/
│   │       └── seed.js        # Seed initial products
│   ├── database/
│   │   └── orders.db          # SQLite database file (gitignored)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.js             # Main app component with routing
│   │   ├── index.js           # React entry point
│   │   ├── components/
│   │   │   ├── ProductCatalog.js  # Product listing page
│   │   │   ├── OrderForm.js       # Order placement form
│   │   │   ├── OrderTracking.js   # Order status lookup
│   │   │   └── AdminOrders.js     # Admin order management
│   │   ├── services/
│   │   │   └── api.js         # API client functions
│   │   └── styles/
│   │       └── App.css        # Basic styling
│   └── package.json
└── README.md
```

## Deployment

### Frontend (Vercel/Netlify)

1. Build the React app:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `build` folder to Vercel or Netlify

3. Set environment variable:
   - `REACT_APP_API_URL` - URL of your deployed backend (e.g., `https://your-backend.onrender.com/api`)

### Backend (Render)

1. Connect your GitHub repository to Render

2. Create a new Web Service

3. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**:
     - `PORT`: (auto-assigned by Render)
     - `DATABASE_PATH`: `./database/orders.db`

**Note**: Render's filesystem is ephemeral. For production, consider migrating to PostgreSQL (Render provides managed PostgreSQL) as SQLite has limitations on cloud platforms.

## Screenshots

*Note: Add screenshots of the application here after running it locally*

## License

ISC


