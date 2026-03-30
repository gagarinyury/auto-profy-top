import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { optimizeImagePath } from '@/lib/carImages';
import { ArrowRight, Star, Headphones, Car } from 'lucide-react';
import { gsap } from 'gsap';

export function HeroSection() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.hero-title-line',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          delay: 0.2,
        }
      );

      // Subtitle animation
      gsap.fromTo(
        '.hero-subtitle',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          delay: 0.7,
        }
      );

      // Buttons animation
      gsap.fromTo(
        '.hero-button',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          delay: 0.9,
        }
      );

      // Car image animation
      gsap.fromTo(
        carRef.current,
        { x: 200, opacity: 0, rotateY: 15 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          ease: 'expo.out',
          delay: 0.5,
        }
      );

      // Trust indicators animation
      gsap.fromTo(
        '.trust-indicator',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power2.out',
          delay: 1.2,
        }
      );

      // Floating animation for car
      gsap.to(carRef.current, {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#FAF7F2] via-[#F5F5F7] to-[#F5E6D3]"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#0071E3]/5 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-0 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-12">
          {/* Left Content */}
          <div ref={contentRef} className="relative z-10 text-center lg:text-left">
            {/* Title */}
            <div ref={titleRef} className="mb-6">
              <div className="overflow-hidden">
                <h1 className="hero-title-line text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#1D1D1F] tracking-tight leading-[1.1]">
                  {t('hero.title1')}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="hero-title-line text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#1D1D1F] tracking-tight leading-[1.1]">
                  {t('hero.title2')}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="hero-title-line text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#D4AF37] tracking-tight leading-[1.1]">
                  {t('hero.title3')}
                </h1>
              </div>
            </div>

            {/* Subtitle */}
            <p className="hero-subtitle text-lg sm:text-xl lg:text-[21px] text-[#86868B] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button
                onClick={() => scrollToSection('#fleet')}
                className="hero-button bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-8 py-6 text-[17px] font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl group"
              >
                {t('hero.exploreFleet')}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => scrollToSection('#booking')}
                variant="outline"
                className="hero-button border-[#1D1D1F]/20 text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white rounded-full px-8 py-6 text-[17px] font-medium transition-all duration-300"
              >
                {t('hero.bookNow')}
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="trust-indicator flex items-center gap-2 text-[15px] text-[#1D1D1F]">
                <div className="w-10 h-10 rounded-full bg-[#0071E3]/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-[#0071E3]" />
                </div>
                <span className="font-medium">{t('hero.vehicles')}</span>
              </div>
              <div className="trust-indicator flex items-center gap-2 text-[15px] text-[#1D1D1F]">
                <div className="w-10 h-10 rounded-full bg-[#34C759]/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#34C759]" />
                </div>
                <span className="font-medium">{t('hero.rating')}</span>
              </div>
              <div className="trust-indicator flex items-center gap-2 text-[15px] text-[#1D1D1F]">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="font-medium">{t('hero.support')}</span>
              </div>
            </div>
          </div>

          {/* Right Content - Car Image */}
          <div className="relative flex items-center justify-center lg:justify-end perspective-1000">
            <img
              ref={carRef}
              src={optimizeImagePath('/images/cars/mercedes-e300-gold.png')}
              alt="Luxury Car"
              fetchPriority="high"
              decoding="async"
              width={1536}
              height={1024}
              className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl object-contain drop-shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            />
            
            {/* Floating badge */}
            <div className="absolute bottom-10 left-0 lg:-left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg animate-pulse">
              <p className="text-xs text-[#86868B]">Starting from</p>
              <p className="text-xl font-bold text-[#1D1D1F]">€50<span className="text-sm font-normal text-[#86868B]">/day</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <span className="text-xs text-[#86868B]">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-[#86868B]/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#86868B]/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
