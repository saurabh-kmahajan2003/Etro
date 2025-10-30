import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft } from 'lucide-react';

const Category = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  // Mock products for different categories
  const categoryProducts = {
    'new-arrivals': [
      { id: 1, name: 'New Silk Dress', price: 349.99, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
      { id: 2, name: 'Latest Handbag', price: 229.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' }
    ],
    'apparel': [
      { id: 1, name: 'Elegant Dress', price: 299.99, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
      { id: 3, name: 'Classic Blazer', price: 179.99, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400' },
      { id: 6, name: 'Summer Dress', price: 89.99, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400' }
    ],
    'bags': [
      { id: 2, name: 'Designer Handbag', price: 199.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
      { id: 5, name: 'Leather Bag', price: 159.99, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400' },
      { id: 8, name: 'Designer Tote', price: 219.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' }
    ],
    'accessories': [
      { id: 11, name: 'Designer Scarf', price: 49.99, image: 'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=400' },
      { id: 12, name: 'Elegant Jewelry', price: 129.99, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400' }
    ],
    'sale': [
      { id: 1, name: 'Elegant Silk Dress', price: 299.99, originalPrice: 399.99, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
      { id: 4, name: 'Evening Gown', price: 449.99, originalPrice: 599.99, image: 'https://images.unsplash.com/photo-1566479179817-cb1c3ff4c5d0?w=400' }
    ]
  };

  const products = categoryProducts[categoryName] || categoryProducts['new-arrivals'];
  const displayName = categoryName.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-rose-600 mb-4"
        >
          <ArrowLeft size={20} />
          Back
        </button>
        <h1 className="text-4xl font-bold text-gray-900">{displayName}</h1>
        <p className="text-gray-600 mt-2">Showing {products.length} products</p>
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <label className="text-sm text-gray-600">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <div className="relative aspect-square bg-gray-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.originalPrice && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  Sale
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-rose-600">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="mt-4 w-full bg-rose-600 text-white py-2 rounded-lg font-medium hover:bg-rose-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;

