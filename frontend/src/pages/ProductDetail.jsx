import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Minus, Plus, Share2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  // Mock product data - in real app, fetch by id
  const product = {
    id: parseInt(id),
    name: 'Elegant Silk Dress',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.5,
    reviews: 127,
    description: 'A stunning silk dress that combines elegance with contemporary style. Perfect for special occasions, this piece features delicate craftsmanship and premium materials.',
    longDescription: `This exquisite silk dress is a timeless addition to your wardrobe. Made from the finest silk, it drapes beautifully and offers unmatched comfort. The elegant design features a flattering cut that accentuates your natural silhouette while maintaining a sophisticated aesthetic.

Crafted with attention to every detail, this dress is perfect for formal events, evening gatherings, or any occasion where you want to make a lasting impression. The premium quality fabric ensures it will be a cherished piece in your collection for years to come.`,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    stockCount: 15
  };

  const increaseQuantity = () => {
    if (quantity < product.stockCount) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, index) => (
              <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full h-full object-cover cursor-pointer hover:opacity-75"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl font-bold text-rose-600">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
              <span className="bg-red-100 text-red-600 text-sm px-3 py-1 rounded-full">
                25% OFF
              </span>
            </div>

            {/* Short Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900">Size</span>
                <span className="text-sm text-gray-600">Size Guide</span>
              </div>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`
                      w-12 h-12 rounded-lg font-semibold transition-all
                      ${selectedSize === size
                        ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-6">
              <span className="font-semibold text-gray-900 block mb-3">Quantity</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={decreaseQuantity}
                  disabled={quantity === 1}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stockCount}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  <Plus size={20} />
                </button>
                <span className="text-sm text-gray-600 ml-4">
                  {product.stockCount} in stock
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
              <button 
                onClick={() => addToCart(product, selectedSize, quantity)}
                className="flex-1 bg-rose-600 text-white py-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`px-6 py-4 border-2 rounded-lg transition-colors ${
                  isInWishlist(product.id)
                    ? 'border-rose-600 bg-rose-50'
                    : 'border-gray-300 hover:border-rose-600 hover:text-rose-600'
                }`}
              >
                <Heart size={24} className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''} />
              </button>
              <button className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:border-rose-600 hover:text-rose-600 transition-colors">
                <Share2 size={24} />
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-gray-600 font-medium min-w-[80px]">SKU:</span>
                <span className="text-gray-900">ETR-{product.id}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-600 font-medium min-w-[80px]">Material:</span>
                <span className="text-gray-900">100% Pure Silk</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-600 font-medium min-w-[80px]">Care:</span>
                <span className="text-gray-900">Dry Clean Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Description Section */}
      <div className="mt-16">
        <div className="border-b border-gray-200">
          <div className="flex gap-8">
            <button className="pb-4 border-b-2 border-rose-600 font-semibold text-gray-900">
              Description
            </button>
            <button className="pb-4 text-gray-600 hover:text-gray-900">
              Shipping & Returns
            </button>
            <button className="pb-4 text-gray-600 hover:text-gray-900">
              Reviews ({product.reviews})
            </button>
          </div>
        </div>
        <div className="mt-8 text-gray-700 leading-relaxed whitespace-pre-line">
          {product.longDescription}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Related products would be rendered here */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

