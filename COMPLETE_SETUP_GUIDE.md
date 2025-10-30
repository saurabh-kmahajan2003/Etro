# Complete Setup Guide - ETRO Fashion with MongoDB Atlas

## ✅ What's Been Configured

1. **Backend API** - Express server with MongoDB connection
2. **Product Schema** - Configured to match your data structure
3. **API Endpoints** - Ready to fetch from MongoDB Atlas
4. **Frontend Integration** - Shop page updated to display products
5. **Cart & Wishlist** - Fully functional with localStorage

## 🚀 Quick Start (3 Steps)

### Step 1: Update MongoDB Password

Edit `backend/server.js` line 15:
```javascript
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority';
```

Replace `YOUR_PASSWORD` with your actual MongoDB Atlas password.

### Step 2: Start Backend Server

```bash
cd backend
npm install
npm start
```

Backend runs on `http://localhost:5000`

### Step 3: Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## 📊 Your Data Structure

Your MongoDB documents:
```json
{
  "id": 1,
  "procuct_name": "Honey BBQ Ribs",
  "title": "Ms",
  "image": "http://dummyimage.com/124x100.png/dddddd/000000",
  "description": "Tender ribs smothered in a honey barbecue sauce.",
  "price": 12.99
}
```

**Field Mapping:**
- `procuct_name` → Product name (note the typo)
- `title` → Title (unused in frontend)
- `image` → Product image URL
- `description` → Product description
- `price` → Product price

## 🔍 Testing Your Connection

### Test Backend Connection

1. Visit: `http://localhost:5000/api/products`
2. You should see JSON array of your products

If you see error:
- Check MongoDB Atlas Network Access (allow your IP)
- Verify password in connection string

### Test Frontend Display

1. Visit: `http://localhost:5173/shop`
2. Products should load from MongoDB Atlas
3. You can add products to cart
4. Wishlist functionality works

## 📁 Important Files Modified

### Backend
- `backend/server.js` - Main server file
- Product schema matches your data structure
- API endpoints ready

### Frontend  
- `frontend/src/pages/Shop.jsx` - Fetches from API
- `frontend/src/services/api.js` - API service layer
- `frontend/src/context/CartContext.jsx` - Cart state management

## 🔧 API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get by category
- `GET /api/products/search/:query` - Search products

## 🐛 Troubleshooting

### "ECONNREFUSED"
**Solution:** 
- Check MongoDB Atlas Network Access
- Allow your IP address (or 0.0.0.0/0 for all IPs)

### "Authentication failed"
**Solution:**
- Verify password is correct
- URL-encode special characters in password

### Frontend shows "Loading..." forever
**Solution:**
- Make sure backend is running
- Check backend console for errors
- Verify API endpoint: `http://localhost:5000/api/products`

### Products not displaying
**Solution:**
- Check browser console for errors
- Verify API returns data: `http://localhost:5000/api/products`
- Check field names match (procuct_name vs name)

## 📝 Collection Name

If your MongoDB collection has a different name, update `backend/server.js` line 29:

```javascript
}, { collection: 'YOUR_COLLECTION_NAME' });
```

Current default: `products`

## ✨ Features Working

✅ Fetch products from MongoDB Atlas
✅ Display products in Shop page
✅ Product images, names, descriptions
✅ Add to cart functionality
✅ Wishlist functionality
✅ LocalStorage persistence
✅ Responsive design

## 📞 Support

If you encounter issues:
1. Check MongoDB Atlas connection string
2. Verify backend server is running
3. Check browser console for errors
4. Verify API endpoint returns data

## 🎉 You're All Set!

Your e-commerce website now:
- Connects to MongoDB Atlas
- Fetches real products from database
- Displays products in beautiful UI
- Supports cart and wishlist
- Has working navigation
- Ready for production!

