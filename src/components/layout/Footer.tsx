import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

const quickLinks = [
  { href: '#fleet', label: 'nav.fleet' },
  { href: '#how-it-works', label: 'nav.howItWorks' },
  { href: '#testimonials', label: 'nav.about' },
  { href: '#contact', label: 'nav.contact' },
];

const vehicleLinks = [
  { href: '#fleet', label: 'fleet.filters.convertibles' },
  { href: '#fleet', label: 'fleet.filters.suvs' },
  { href: '#fleet', label: 'fleet.filters.sedans' },
  { href: '#fleet', label: 'fleet.filters.vans' },
];

const legalLinks = [
  { href: '#', label: 'footer.terms' },
  { href: '#', label: 'footer.privacy' },
  { href: '#', label: 'footer.cookies' },
];

export function Footer() {
  const { t } = useTranslation();

  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1D1D1F] text-white py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xl font-semibold tracking-tight mb-4 block"
            >
              Auto.profy.top
            </a>
            <p className="text-sm text-[#86868B] mb-6">
              {t('footer.tagline')}
            </p>
            <LanguageSwitcher />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#86868B] hover:text-white transition-colors duration-200"
                  >
                    {t(link.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicles */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t('footer.vehicles')}</h4>
            <ul className="space-y-3">
              {vehicleLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#86868B] hover:text-white transition-colors duration-200"
                  >
                    {t(link.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#86868B] hover:text-white transition-colors duration-200"
                  >
                    {t(link.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#86868B]">
            © 2025 Dieu du Soleil. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+33755209758"
              className="text-sm text-[#86868B] hover:text-white transition-colors"
            >
              +33 7 55 20 97 58
            </a>
            <a
              href="mailto:auto@profy.top"
              className="text-sm text-[#86868B] hover:text-white transition-colors"
            >
              auto@profy.top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
