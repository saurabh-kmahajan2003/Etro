# 🔧 Troubleshooting: Products Not Showing

## Issue: Products are not displaying on the frontend

### Quick Fix Steps:

#### 1. Verify .env Files Exist
```bash
# Check backend
cd backend
ls .env  # Should exist

# Check frontend  
cd ../frontend
ls .env  # Should exist
```

#### 2. Start Backend Server
```bash
cd backend
npm start
```

**Expected Output:**
```
🚀 ETRO Fashion API Server
📍 Running on: http://localhost:5000
✅ Connected to MongoDB Atlas
```

**If Error:** Check your MONGODB_URI in backend/.env

#### 3. Test Backend Connection
Visit: **http://localhost:5000/api/health**

Should return:
```json
{"status":"ok","message":"ETRO Fashion API is running"}
```

If not working, backend isn't running. Check the terminal for errors.

#### 4. Test Products API
Visit: **http://localhost:5000/api/products**

Should return your products array.

**If Empty Array:**
- MongoDB connection works but no products in database
- Check MongoDB Atlas for your collection
- Verify collection name matches "products"

**If Connection Error:**
- Check MONGODB_URI in backend/.env
- Verify password is correct: `Fashion@123`
- Ensure MongoDB Atlas allows your IP address

#### 5. Start Frontend
```bash
cd frontend
npm run dev
```

Visit: **http://localhost:5173/shop**

#### 6. Check Browser Console
Open browser DevTools (F12) → Console

**Common Errors:**
- `Failed to fetch` → Backend not running
- `CORS error` → Backend CORS not configured
- `Network error` → Backend URL incorrect

## Common Issues & Solutions

### Issue 1: Backend Won't Start
**Error:** `MONGODB_URI is not set`

**Solution:**
1. Create `backend/.env` file
2. Add:
```
MONGODB_URI=mongodb+srv://fashion:Fashion%40123@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority
API_KEY=etro-fashion-secret-123
PORT=5000
```
3. Restart backend

### Issue 2: MongoDB Connection Failed
**Error:** `MongoDB connection error`

**Solutions:**
1. Check MongoDB Atlas password: `Fashion@123`
2. Verify Network Access in MongoDB Atlas allows your IP
3. URL-encode special characters (@ becomes %40)

### Issue 3: Products API Returns Empty Array
**Solution:**
- Your database collection exists but is empty
- Add products to MongoDB Atlas
- Or use hardcoded products for testing

### Issue 4: Frontend Shows "Loading..." Forever
**Causes:**
- Backend not running
- Wrong API URL in frontend/.env
- CORS error

**Solutions:**
1. Check backend is running: `http://localhost:5000/api/health`
2. Verify frontend/.env has: `VITE_API_URL=http://localhost:5000/api`
3. Restart frontend after changing .env

### Issue 5: CORS Error
**Error:** `Access-Control-Allow-Origin`

**Solution:**
- Backend has CORS enabled by default
- Check server.js has: `app.use(cors());`

## Quick Test Commands

### Check Backend Connection
```bash
curl http://localhost:5000/api/health
```

### Check Products
```bash
curl http://localhost:5000/api/products
```

### Check if ports are in use
```bash
netstat -ano | findstr :5000
netstat -ano | findstr :5173
```

## Verification Checklist

- [ ] Backend .env file exists
- [ ] Frontend .env file exists
- [ ] Backend server is running
- [ ] MongoDB connection successful (check backend console)
- [ ] API health check works
- [ ] Products API returns data
- [ ] Frontend starts without errors
- [ ] Browser console shows no errors
- [ ] Network tab shows API calls

## Still Not Working?

1. **Check Backend Console:**
   - Look for MongoDB connection messages
   - Check for any error messages

2. **Check Frontend Console:**
   - Open browser DevTools
   - Look for failed API requests
   - Check Network tab

3. **Check MongoDB Atlas:**
   - Verify database exists
   - Verify collection has data
   - Check network access settings

4. **Restart Everything:**
   ```bash
   # Kill backend
   # Restart
   cd backend && npm start
   
   # In new terminal
   cd frontend && npm run dev
   ```

