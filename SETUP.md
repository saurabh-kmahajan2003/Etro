# MongoDB Atlas Setup Guide for ETRO Fashion

## Quick Start

### 1. Start the Backend Server

```bash
cd backend
npm install
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Update Your MongoDB Password

You need to update the connection string with your actual MongoDB Atlas password.

**Option A: Update directly in `backend/server.js`**

Find line 15 and replace `fashion123` with your actual password:
```javascript
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority';
```

**Option B: Create a `.env` file (Recommended)**

Create a file `backend/.env`:
```
MONGODB_URI=mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority
PORT=5000
```

### 3. Seed the Database

Once the backend is running, visit:
```
http://localhost:5000/api/products/seed
```

This will populate your MongoDB Atlas database with sample products.

### 4. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### 5. Update Frontend to Use API (Optional)

The frontend is currently configured to fetch from the API. If you want to use the hardcoded products instead while setting up, the app will work with existing data.

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get by category
- `GET /api/products/search/:query` - Search products
- `POST /api/products/seed` - Seed database

## MongoDB Atlas Setup (If you haven't done this yet)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster (Free tier: M0)
4. Create a database user:
   - Username: `fashion`
   - Password: (choose your own password)
5. Add your IP address to Network Access (or allow 0.0.0.0/0 for all IPs)
6. Get your connection string and replace the password

## Environment Variables

Create `backend/.env`:
```
MONGODB_URI=mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority
PORT=5000
```

Create `frontend/.env` (optional):
```
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

### Connection refused
- Make sure MongoDB Atlas allows your IP address
- Check your password is correct
- Ensure the cluster is running

### Cannot find module 'express'
- Run `npm install` in the backend directory

### API not responding
- Check that the backend is running on port 5000
- Verify CORS is enabled (it should be by default)

## Current Status

✅ Backend API created with Express + Mongoose
✅ MongoDB Atlas connection configured
✅ Product schema defined
✅ API endpoints created
✅ Frontend API service layer created
✅ Shop page updated to fetch from API

**Next Steps:**
1. Update MongoDB password in connection string
2. Start backend server
3. Seed the database
4. Test API endpoints
5. Frontend will automatically fetch from API

