# 🚀 Quick Start Guide - ETRO Fashion with MongoDB Atlas & API Key

## ⚡ 3-Minute Setup

### Step 1: Create Backend .env File

**Create:** `backend/.env`

```env
MONGODB_URI=mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority
API_KEY=etro-fashion-secret-123
PORT=5000
```

**Replace:** `YOUR_PASSWORD` with your MongoDB Atlas password

---

### Step 2: Create Frontend .env File

**Create:** `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_API_KEY=etro-fashion-secret-123
```

**Important:** The `VITE_API_KEY` must match `API_KEY` in backend/.env

---

### Step 3: Install Dependencies & Start

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## ✅ Done! 

Visit: **http://localhost:5173/shop**

Your products from MongoDB Atlas will load automatically! 🎉

---

## 🔍 Verify Connection

### Check Backend Health
Visit: **http://localhost:5000/api/health**

Should show: `{"status":"ok","message":"ETRO Fashion API is running"}`

### Check Products API
Visit: **http://localhost:5000/api/products**

Should show your product array from MongoDB Atlas

---

## 🐛 If Something Doesn't Work

### Backend won't start
- Check `backend/.env` file exists
- Verify `MONGODB_URI` has correct password
- Make sure MongoDB Atlas allows your IP address

### Frontend shows "Loading..."
- Check backend is running: `http://localhost:5000/api/health`
- Verify `frontend/.env` has correct `VITE_API_KEY`
- Check browser console for errors

### Products not showing
- Verify backend returns data: `http://localhost:5000/api/products`
- Check MongoDB collection name (should be "products")
- Verify field names match (procuct_name, price, image, description)

---

## 📋 What's Configured

✅ API Key authentication (optional - development mode disabled)  
✅ MongoDB Atlas connection  
✅ Product fetching from your database  
✅ Frontend displays your products  
✅ Add to cart functionality  
✅ Wishlist functionality  

---

## 📖 Detailed Setup

See `API_SETUP_GUIDE.md` for complete documentation

---

## 🔑 Generate Secure API Key

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output to both .env files

---

**You're all set! Enjoy your e-commerce site! 🛍️**


