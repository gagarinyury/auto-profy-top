import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  scrolled: boolean;
}

export function Navbar({ scrolled }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#fleet', label: t('nav.fleet') },
    { href: '#how-it-works', label: t('nav.howItWorks') },
    { href: '#testimonials', label: t('nav.about') },
    { href: '#contact', label: t('nav.contact') },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="text-lg lg:text-xl font-semibold tracking-tight text-[#1D1D1F] hover:tracking-wide transition-all duration-300"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Auto.profy.top
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative text-[15px] font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-[#0071E3] transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3 lg:gap-4">
            <LanguageSwitcher />
            
            <a
              href="tel:+33755209758"
              className="hidden sm:flex items-center gap-2 text-[15px] font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">+33 7 55 20 97 58</span>
            </a>

            <Button
              onClick={() => scrollToSection('#booking')}
              className="hidden md:flex bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-5 py-2 text-[15px] font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              {t('nav.bookNow')}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-white">
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => scrollToSection(link.href)}
                      className="text-left text-lg font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                  <hr className="border-gray-200" />
                  <a
                    href="tel:+33755209758"
                    className="flex items-center gap-2 text-lg font-medium text-[#1D1D1F]"
                  >
                    <Phone className="w-5 h-5" />
                    +33 7 55 20 97 58
                  </a>
                  <Button
                    onClick={() => scrollToSection('#booking')}
                    className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full w-full"
                  >
                    {t('nav.bookNow')}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Bottom border animation */}
      <div
        className={`h-px bg-black/8 transition-all duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </header>
  );
}
