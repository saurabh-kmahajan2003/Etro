# API Key & Environment Variables Setup Guide

## 📋 Quick Setup (3 Steps)

### Step 1: Create Backend .env File

Create a file named `.env` in the `backend` folder:

```bash
cd backend
touch .env  # or create manually
```

Add this content to `backend/.env`:
```env
# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority

# API Key for authentication (optional)
API_KEY=etro-fashion-secret-key-123

# Server Port
PORT=5000
```

**Important:** 
- Replace `YOUR_PASSWORD` with your actual MongoDB Atlas password
- You can use any string for `API_KEY` or generate one:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

### Step 2: Create Frontend .env File

Create a file named `.env` in the `frontend` folder:

```bash
cd frontend
touch .env  # or create manually
```

Add this content to `frontend/.env`:
```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api

# API Key (must match backend API_KEY)
VITE_API_KEY=etro-fashion-secret-key-123
```

**Important:** The `VITE_API_KEY` must match the `API_KEY` in your backend `.env` file.

### Step 3: Restart Your Servers

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## 🔑 How API Key Authentication Works

### Without API Key (Development Mode)
If you don't set `API_KEY` in backend `.env`, all requests work without authentication.

### With API Key (Production Mode)
When `API_KEY` is set, you must include it in requests:

```javascript
fetch('http://localhost:5000/api/products', {
  headers: {
    'x-api-key': 'your-api-key-here'
  }
})
```

The frontend automatically includes the API key from `.env`.

## 📊 Testing Your Setup

### Test 1: Health Check (No Auth Required)
```bash
curl http://localhost:5000/api/health
```
Should return: `{"status":"ok","message":"ETRO Fashion API is running"}`

### Test 2: Get Products (With Auth)
```bash
curl http://localhost:5000/api/products \
  -H "x-api-key: etro-fashion-secret-key-123"
```
Should return your products array.

### Test 3: Without API Key (Should Fail)
```bash
curl http://localhost:5000/api/products
```
Should return: `{"error":"API key required"}`

## 🔒 Security Best Practices

1. **Never commit .env files to git**
   - Add `.env` to `.gitignore`
   
2. **Use strong API keys**
   - Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - Use at least 32 characters

3. **Different keys for development/production**
   - Development: Use simple keys for testing
   - Production: Use strong, randomly generated keys

4. **Rotate API keys regularly**
   - Change keys periodically for security

## 📁 File Structure

```
womenFashoin/
├── backend/
│   ├── .env              ← Create this file
│   ├── .env.example      ← Template provided
│   └── server.js
├── frontend/
│   ├── .env              ← Create this file
│   ├── .env.example      ← Template provided
│   └── src/
│       └── services/
│           └── api.js     ← Updated to use API key
```

## 🐛 Troubleshooting

### "API key required"
**Problem:** Frontend not sending API key

**Solution:**
1. Check `frontend/.env` has `VITE_API_KEY`
2. Restart frontend dev server
3. Verify API key matches backend

### "Invalid API key"
**Problem:** API keys don't match

**Solution:**
1. Compare `frontend/.env` and `backend/.env`
2. Ensure `VITE_API_KEY` === `API_KEY`
3. Restart both servers

### "MONGODB_URI is not set"
**Problem:** MongoDB connection string missing

**Solution:**
1. Create `backend/.env` file
2. Add `MONGODB_URI` with your connection string
3. Replace `YOUR_PASSWORD` with actual password

### Products not loading
**Problem:** API calls failing

**Solution:**
1. Check backend is running: `http://localhost:5000/api/health`
2. Test with curl: `curl http://localhost:5000/api/products -H "x-api-key: your-key"`
3. Check browser console for errors

## 📝 Environment Variables Reference

### Backend (.env)
```env
MONGODB_URI=mongodb+srv://...        # MongoDB connection string
API_KEY=your-secret-key              # API authentication key
PORT=5000                             # Server port
NODE_ENV=development                  # Environment mode
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api   # Backend API URL
VITE_API_KEY=your-secret-key              # Must match backend API_KEY
```

## ✅ Verification Checklist

- [ ] Created `backend/.env` with MONGODB_URI
- [ ] Created `frontend/.env` with VITE_API_KEY
- [ ] API_KEY matches in both files
- [ ] Backend server starts without errors
- [ ] Frontend can fetch products
- [ ] .env files added to .gitignore

## 🎉 You're Done!

Your API is now secured with authentication keys!


