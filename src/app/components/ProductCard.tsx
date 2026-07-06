import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="group cursor-pointer"
      >
        <div className="relative overflow-hidden bg-[#F5F5F5] aspect-square mb-4 rounded-lg">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="space-y-1">
          <h3 className="font-bold text-base md:text-lg group-hover:text-[#FF3B30] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm opacity-60">{product.category.charAt(0).toUpperCase() + product.category.slice(1)}'s Shoe</p>
          <p className="font-bold text-base md:text-lg">{formatPrice(product.price)}</p>
        </div>
      </motion.div>
    </Link>
  );
}
