# ETRO Fashion Backend API

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority
PORT=5000
```

3. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search/:query` - Search products
- `POST /api/products/seed` - Seed database with sample products (optional)

## Database Setup

Replace `YOUR_PASSWORD` in the MongoDB connection string with your actual database password.

## Seed Initial Data

Visit `http://localhost:5000/api/products/seed` to populate your database with sample products.

