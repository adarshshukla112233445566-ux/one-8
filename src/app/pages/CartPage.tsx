import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const shipping = totalPrice >= 5000 ? 0 : 200;
  const tax = Math.round(totalPrice * 0.05);
  const finalTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 px-4"
        >
          <div className="w-24 h-24 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-12 h-12 opacity-40" />
          </div>
          <h2 className="text-2xl md:text-3xl font-black">Your cart is empty</h2>
          <p className="opacity-60 max-w-md">
            Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
          </p>
          <Link to="/products/men">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-black text-white font-bold hover:bg-gray-900 transition-colors"
            >
              Start Shopping
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-8 md:mb-12">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-gray-200 p-4 md:p-6 rounded-lg"
              >
                <div className="flex gap-4 md:gap-6">
                  {/* Product Image */}
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-[#F5F5F5] rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-bold text-lg md:text-xl hover:text-[#FF3B30] transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm opacity-60 mt-1">
                        {item.product.category.charAt(0).toUpperCase() + item.product.category.slice(1)}'s Shoe
                      </p>
                      <div className="mt-2 text-sm space-y-1">
                        <p>
                          <span className="opacity-60">Size:</span> <span className="font-medium">{item.size}</span>
                        </p>
                        <p>
                          <span className="opacity-60">Color:</span> <span className="font-medium">{item.color}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </motion.button>
                        <span className="font-bold w-8 text-center">{item.quantity}</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex items-center gap-4">
                        <p className="font-bold text-lg md:text-xl">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                          className="text-[#FF3B30] hover:opacity-70 transition-opacity"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#F5F5F5] p-6 md:p-8 rounded-lg sticky top-24"
            >
              <h2 className="text-2xl font-black mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="opacity-60">Subtotal</span>
                  <span className="font-bold">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-60">Shipping</span>
                  <span className="font-bold">
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-[#FF3B30] font-medium">
                    🎉 You've qualified for free shipping!
                  </p>
                )}
                {shipping > 0 && (
                  <p className="text-xs opacity-60">
                    Add {formatPrice(5000 - totalPrice)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between">
                  <span className="opacity-60">Tax (5%)</span>
                  <span className="font-bold">{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="border-t-2 border-black pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black">Total</span>
                  <span className="text-2xl font-black">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-black text-white font-bold text-lg hover:bg-gray-900 transition-colors mb-4"
              >
                Proceed to Checkout
              </motion.button>

              <Link to="/products/men">
                <button className="w-full py-3 border-2 border-black font-bold hover:bg-black hover:text-white transition-colors">
                  Continue Shopping
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
