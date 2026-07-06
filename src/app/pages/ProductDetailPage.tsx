import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Heart, Star, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <button
            onClick={() => navigate('/products/men')}
            className="px-6 py-3 bg-black text-white font-bold hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    if (!selectedColor) {
      toast.error('Please select a color');
      return;
    }

    addToCart(product, selectedSize, selectedColor);
    setAddedToCart(true);
    toast.success('Added to cart!');
    
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative bg-[#F5F5F5] rounded-lg overflow-hidden aspect-square"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
            >
              <Heart
                className={`w-6 h-6 ${
                  isWishlisted ? 'fill-[#FF3B30] text-[#FF3B30]' : 'text-black'
                }`}
              />
            </motion.button>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm opacity-60 mb-2">
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}'s Shoe
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-[#FF3B30] text-[#FF3B30]'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm opacity-60">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <p className="text-2xl md:text-3xl font-bold">{formatPrice(product.price)}</p>
            </div>

            <p className="text-base md:text-lg opacity-70 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div>
              <h3 className="font-bold mb-3">Select Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border-2 font-medium transition-all ${
                      selectedColor === color
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-bold mb-3">Select Size</h3>
              <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border-2 font-bold transition-all ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full py-4 bg-black text-white font-bold text-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
            >
              {addedToCart ? (
                <>
                  <Check className="w-6 h-6" />
                  Added to Cart
                </>
              ) : (
                'Add to Cart'
              )}
            </motion.button>

            {/* Product Features */}
            <div className="border-t pt-6 space-y-3">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#FF3B30] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Premium Materials</p>
                  <p className="text-sm opacity-60">High-quality construction for lasting comfort</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#FF3B30] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Free Shipping</p>
                  <p className="text-sm opacity-60">On orders over ₹5,000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#FF3B30] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">30-Day Returns</p>
                  <p className="text-sm opacity-60">Easy returns and exchanges</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <div className="border-t py-12">
          <h2 className="text-2xl md:text-3xl font-black mb-8">Customer Reviews</h2>
          <div className="space-y-6">
            {[
              {
                author: 'Raj Kumar',
                rating: 5,
                date: 'March 10, 2026',
                comment: 'Best sneakers I have ever owned. The cushioning is amazing and they look fantastic!',
              },
              {
                author: 'Priya Singh',
                rating: 4,
                date: 'March 5, 2026',
                comment: 'Great shoes, very comfortable. Took a few days to break in but worth it.',
              },
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-b pb-6 last:border-0"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold">{review.author}</p>
                  <p className="text-sm opacity-60">{review.date}</p>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'fill-[#FF3B30] text-[#FF3B30]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="opacity-70">{review.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t py-12">
            <h2 className="text-2xl md:text-3xl font-black mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div
                    onClick={() => navigate(`/product/${relatedProduct.id}`)}
                    className="cursor-pointer group"
                  >
                    <div className="relative overflow-hidden bg-[#F5F5F5] aspect-square mb-3 rounded-lg">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="font-bold group-hover:text-[#FF3B30] transition-colors">
                      {relatedProduct.name}
                    </p>
                    <p className="opacity-60 text-sm">{formatPrice(relatedProduct.price)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
