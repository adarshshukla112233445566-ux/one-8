import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import heroShoe from '@/imports/image-2.png';

export function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  const categoryImages = {
    men: 'https://images.unsplash.com/photo-1568923976072-2ec1a682cbd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYW1lcmljYW4lMjBtYW4lMjBhdGhsZXRlJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzczNzU2NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    women: 'https://images.unsplash.com/photo-1758684051112-3df152ce3256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwYXRobGV0ZSUyMHJ1bm5pbmclMjBzcG9ydHl8ZW58MXx8fHwxNzczNzU2NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    kids: 'https://images.unsplash.com/photo-1767902012345-bd31f0ba76d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMGtpZCUyMHBsYXlpbmclMjBzcG9ydHMlMjBhY3RpdmV8ZW58MXx8fHwxNzczNzU2NDAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  };

  const athleteImage = 'https://images.unsplash.com/photo-1762709753339-7bd2fea1f346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBhdGhsZXRlJTIwcnVubmluZyUyMG1vdGlvbiUyMGludGVuc2V8ZW58MXx8fHwxNzczNzU2NDAzfDA&ixlib=rb-4.1.0&q=80&w=1080';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[500px] md:min-h-[600px] lg:min-h-[700px] py-12 md:py-16">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10 space-y-6 md:space-y-8"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-none">
                CRAFTED TO LAST.
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl opacity-90">
                Premium Leather. Iconic Silhouettes.
              </p>
              <Link to="/products/men">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-black transition-colors"
                >
                  Shop Now
                </motion.button>
              </Link>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[300px] md:h-[450px] lg:h-[550px]"
            >
              <img
                src={heroShoe}
                alt="Crimson leather sneaker — hero product"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black mb-8 md:mb-12 text-center"
          >
            FEATURED PRODUCTS
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="bg-[#F5F5F5] py-12 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {[
              { name: 'MEN', path: '/products/men', image: categoryImages.men },
              { name: 'WOMEN', path: '/products/women', image: categoryImages.women },
              { name: 'KIDS', path: '/products/kids', image: categoryImages.kids },
            ].map((category, index) => (
              <Link key={category.name} to={category.path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="relative h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden group cursor-pointer rounded-lg"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <h3 className="text-white text-4xl md:text-5xl lg:text-6xl font-black">
                      {category.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="bg-black text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center py-12 md:py-20">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                THE NEW CLASSICS
              </h2>
              <p className="text-lg md:text-xl opacity-80">
                Heritage silhouettes rebuilt for those who move with purpose.
              </p>
              <Link to="/products/men">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2"
                >
                  Discover More
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[300px] md:h-[400px] lg:h-[500px]"
            >
              <img
                src={athleteImage}
                alt="Athlete in motion"
                className="w-full h-full object-cover rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Storytelling Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto space-y-6"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black">
              MADE WITH INTENTION
            </h2>
            <p className="text-lg md:text-xl opacity-70 leading-relaxed">
              Every pair is shaped from full-grain leather, stitched with care, and finished with
              a gum sole that only gets better with time. We don't chase trends — we build shoes
              that outlast them.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div>
                <div className="text-4xl md:text-5xl font-black text-[#FF3B30]">500K+</div>
                <div className="text-sm md:text-base opacity-60 mt-2">Happy Athletes</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-[#FF3B30]">50+</div>
                <div className="text-sm md:text-base opacity-60 mt-2">Countries Worldwide</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-[#FF3B30]">1M+</div>
                <div className="text-sm md:text-base opacity-60 mt-2">Products Sold</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
