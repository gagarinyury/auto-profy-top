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
          ? 'bg-[rgba(251,245,237,0.78)] backdrop-blur-2xl shadow-[0_18px_40px_rgba(44,27,8,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-24">
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-display text-[1.55rem] leading-none tracking-[-0.05em] text-[#221c18] transition-transform duration-300 group-hover:translate-x-[1px] lg:text-[1.9rem]">
              Auto.profy.top
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative text-[14px] font-medium text-[#6d645d] hover:text-[#221c18] transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 h-px w-0 bg-[#b18b5a] transition-all duration-300 group-hover:left-0 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3 lg:gap-4">
            <LanguageSwitcher />
            
            <a
              href="tel:+33755209758"
              className="hidden sm:flex items-center gap-2 text-[14px] font-medium text-[#5f5650] hover:text-[#221c18] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">+33 7 55 20 97 58</span>
            </a>

            <Button
              onClick={() => scrollToSection('#booking')}
              className="hidden md:flex rounded-full bg-[#1d1814] px-6 py-2.5 text-[14px] font-medium text-[#fffaf4] shadow-[0_14px_30px_rgba(35,24,12,0.12)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#17120f] hover:shadow-[0_18px_34px_rgba(35,24,12,0.16)]"
            >
              {t('nav.bookNow')}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full border border-[#e5d7c6] bg-[rgba(255,250,244,0.68)] text-[#221c18] hover:bg-white">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] border-l border-[#e5d7c6] bg-[#fffaf4]">
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => scrollToSection(link.href)}
                      className="text-left text-lg font-medium text-[#221c18] hover:text-[#8d6b3f] transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                  <hr className="border-gray-200" />
                  <a
                    href="tel:+33755209758"
                    className="flex items-center gap-2 text-lg font-medium text-[#221c18]"
                  >
                    <Phone className="w-5 h-5" />
                    +33 7 55 20 97 58
                  </a>
                  <Button
                    onClick={() => scrollToSection('#booking')}
                    className="w-full rounded-full bg-[#1d1814] text-[#fffaf4] hover:bg-[#17120f]"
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
        className={`h-px bg-[#ddcfbf] transition-all duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </header>
  );
}
