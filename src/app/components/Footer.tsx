import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-[#F5F5F5] text-black">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Customer Service */}
          <div>
            <h3 className="font-bold mb-4 md:mb-6">{t('footer.customerService')}</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link
                  to="/contact"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.contactUs')}
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.shippingInfo')}
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.returns')}
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.faqs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-bold mb-4 md:mb-6">{t('footer.shop')}</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link
                  to="/products/men"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.men')}
                </Link>
              </li>
              <li>
                <Link
                  to="/products/women"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.women')}
                </Link>
              </li>
              <li>
                <Link
                  to="/products/kids"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.kids')}
                </Link>
              </li>
              <li>
                <Link
                  to="/products/sale"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.sale')}
                </Link>
              </li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-bold mb-4 md:mb-6">{t('footer.aboutUs')}</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link
                  to="/story"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.story')}
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.careers')}
                </Link>
              </li>
              <li>
                <Link
                  to="/sustainability"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {t('footer.sustainability')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-bold mb-4 md:mb-6">{t('footer.followUs')}</h3>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#FF3B30] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#FF3B30] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#FF3B30] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#FF3B30] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-black/10 text-center">
          <p className="text-sm opacity-60">{t('footer.copy')}</p>
        </div>
      </div>
    </footer>
  );
}

