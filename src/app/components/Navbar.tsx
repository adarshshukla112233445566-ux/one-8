import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useI18n } from '../i18n/I18nProvider';
import logoImg from '@/imports/image-1.png';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();
  const { t, lang, setLang } = useI18n();

  const navItems = [
    { nameKey: 'nav.men' as const, path: '/products/men' },
    { nameKey: 'nav.women' as const, path: '/products/women' },
    { nameKey: 'nav.kids' as const, path: '/products/kids' },
    { nameKey: 'nav.sale' as const, path: '/products/sale' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-black text-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={logoImg}
                alt="Brand logo"
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 transition-opacity hover:opacity-70 ${
                    isActive(item.path) ? 'opacity-100' : 'opacity-90'
                  }`}
                >
                  {t(item.nameKey)}
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <button className="hover:opacity-70 transition-opacity hidden md:block" aria-label={t('nav.search')}>
                <Search className="w-5 h-5" />
              </button>
              <Link to="/login" className="hover:opacity-70 transition-opacity hidden md:block" aria-label={t('nav.account')}>
                <User className="w-5 h-5" />
              </Link>
              <Link to="/cart" className="relative hover:opacity-70 transition-opacity">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-[#FF3B30] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden hover:opacity-70 transition-opacity"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 bg-black text-white z-40 md:hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-3 text-lg ${
                    isActive(item.path) ? 'text-[#FF3B30]' : ''
                  }`}
                >
                  {t(item.nameKey)}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/20 space-y-4">
                <button className="flex items-center space-x-3 w-full py-3">
                  <Search className="w-5 h-5" />
                  <span>{t('nav.search')}</span>
                </button>
                <button className="flex items-center space-x-3 w-full py-3">
                  <User className="w-5 h-5" />
                  <span>{t('nav.account')}</span>
                </button>

                <div className="pt-4 border-t border-white/20">
                  <div className="text-xs uppercase tracking-widest opacity-60 mb-2">
                    Language
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLang('en')}
                      className={`px-3 py-2 border-2 text-sm font-medium transition-colors ${
                        lang === 'en'
                          ? 'bg-white text-black border-white'
                          : 'border-white/30 hover:border-white'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      onClick={() => setLang('kr')}
                      className={`px-3 py-2 border-2 text-sm font-medium transition-colors ${
                        lang === 'kr'
                          ? 'bg-white text-black border-white'
                          : 'border-white/30 hover:border-white'
                      }`}
                    >
                      KR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
