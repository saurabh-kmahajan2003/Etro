# MongoDB Atlas Connection Setup

## Your Connection String

```
mongodb+srv://fashion:<db_password>@cluster0.znnwud7.mongodb.net/?appName=Cluster0
```

**Replace `<db_password>` with your actual MongoDB Atlas password.**

## Quick Setup Steps

### 1. Update Backend Connection String

Edit `backend/server.js` line 15:

```javascript
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://fashion:YOUR_PASSWORD@cluster0.znnwud7.mongodb.net/etrofashion?retryWrites=true&w=majority';
```

### 2. Start Backend Server

```bash
cd backend
npm start
```

Server will run on `http://localhost:5000`

### 3. Test Connection

Visit `http://localhost:5000/api/products`

If connected, you'll see your products from MongoDB Atlas!

## Your Data Structure

Your MongoDB documents have this structure:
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

## Collection Name

If your collection is not named "products", update line 29 in `backend/server.js`:

```javascript
const productSchema = new mongoose.Schema({
  id: Number,
  procuct_name: String,
  title: String,
  image: String,
  description: String,
  price: Number
}, { collection: 'YOUR_COLLECTION_NAME' });  // Update this
```

## Frontend Integration

The frontend will automatically fetch from `http://localhost:5000/api/products`

The Shop page is already configured to display products using:
- `product.procuct_name` for name (note the typo in the field name)
- `product.price` for price
- `product.image` for images
- `product.description` for description

## Troubleshooting

### "Connection refused" or "ECONNREFUSED"
- Make sure MongoDB Atlas allows your IP address
- Go to MongoDB Atlas → Network Access
- Add `0.0.0.0/0` (Allow all IPs) or add your current IP

### "Invalid credentials"
- Double-check your password in the connection string
- URL-encode special characters in password

### "Database name invalid"
- Make sure the database name exists in MongoDB Atlas
- Current: `etrofashion` (you can change this in the connection string)

### "Cannot read property 'procuct_name'"
- Make sure your MongoDB documents have the `procuct_name` field
- Check collection name matches your MongoDB collection

## Test Your Setup

1. Start backend: `cd backend && npm start`
2. Open browser: `http://localhost:5000/api/products`
3. You should see your products array
4. Start frontend: `cd frontend && npm run dev`
5. Visit shop page to see products

