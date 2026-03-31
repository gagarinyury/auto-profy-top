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
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute left-[-6rem] top-20 h-72 w-72 rounded-full bg-[#ffffff]/60 blur-3xl" />
      <div className="absolute right-[-5rem] top-24 h-80 w-80 rounded-full bg-[#e9d7c0]/45 blur-3xl" />
      <div className="absolute bottom-[-4rem] right-[10%] h-72 w-72 rounded-full bg-[#efe1d0]/55 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-0 w-full">
        <div className="grid min-h-screen items-center gap-10 py-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16">
          {/* Left Content */}
          <div ref={contentRef} className="relative z-10 text-center lg:text-left">
            <div className="eyebrow mb-7">
              <span className="h-2 w-2 rounded-full bg-[#b18b5a]" />
              {t('hero.collectionTag')}
            </div>

            {/* Title */}
            <div ref={titleRef} className="mb-7">
              <div className="overflow-hidden">
                <h1 className="hero-title-line font-display text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#221c18] sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
                  {t('hero.title1')}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="hero-title-line font-display text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#221c18] sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
                  {t('hero.title2')}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="hero-title-line font-display text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#9b7647] sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
                  {t('hero.title3')}
                </h1>
              </div>
            </div>

            {/* Subtitle */}
            <p className="hero-subtitle mb-9 max-w-xl text-lg leading-relaxed text-[#6c635c] sm:text-xl lg:mx-0 lg:text-[21px]">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="mb-11 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button
                onClick={() => scrollToSection('#fleet')}
                className="hero-button group rounded-full bg-[#1d1814] px-8 py-6 text-[16px] font-medium text-[#fffaf4] shadow-[0_16px_34px_rgba(37,24,12,0.14)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#17120f] hover:shadow-[0_22px_42px_rgba(37,24,12,0.18)]"
              >
                {t('hero.exploreFleet')}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => scrollToSection('#booking')}
                variant="outline"
                className="hero-button rounded-full border border-[#dccbb4] bg-[rgba(255,250,244,0.68)] px-8 py-6 text-[16px] font-medium text-[#221c18] transition-all duration-300 hover:bg-white"
              >
                {t('hero.bookNow')}
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <div className="trust-indicator flex items-center gap-3 rounded-full border border-[#e7d9c8] bg-[rgba(255,251,246,0.72)] px-4 py-3 text-[14px] text-[#221c18] shadow-[0_8px_20px_rgba(42,27,12,0.04)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2e7d8]">
                  <Car className="w-4 h-4 text-[#8d6b3f]" />
                </div>
                <span className="font-medium">{t('hero.vehicles')}</span>
              </div>
              <div className="trust-indicator flex items-center gap-3 rounded-full border border-[#e7d9c8] bg-[rgba(255,251,246,0.72)] px-4 py-3 text-[14px] text-[#221c18] shadow-[0_8px_20px_rgba(42,27,12,0.04)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5ecdf]">
                  <Star className="w-4 h-4 text-[#8d6b3f]" />
                </div>
                <span className="font-medium">{t('hero.rating')}</span>
              </div>
              <div className="trust-indicator flex items-center gap-3 rounded-full border border-[#e7d9c8] bg-[rgba(255,251,246,0.72)] px-4 py-3 text-[14px] text-[#221c18] shadow-[0_8px_20px_rgba(42,27,12,0.04)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2e7d8]">
                  <Headphones className="w-4 h-4 text-[#8d6b3f]" />
                </div>
                <span className="font-medium">{t('hero.support')}</span>
              </div>
            </div>
          </div>

          {/* Right Content - Car Image */}
          <div className="relative flex items-center justify-center lg:justify-end perspective-1000">
            <div className="relative w-full max-w-[44rem] rounded-[36px] border border-[#e5d7c6] bg-[linear-gradient(180deg,rgba(255,253,249,0.96),rgba(244,236,226,0.82))] p-6 shadow-[0_30px_70px_rgba(47,31,12,0.08)] sm:p-8">
              <div className="absolute inset-x-10 top-5 h-px bg-gradient-to-r from-transparent via-[#d6c1a4] to-transparent" />
              <img
                ref={carRef}
                src={optimizeImagePath('/images/cars/mercedes-e300-gold.png')}
                alt={t('hero.imageAlt')}
                fetchPriority="high"
                decoding="async"
                width={1536}
                height={1024}
                className="w-full object-contain drop-shadow-[0_26px_45px_rgba(41,28,12,0.16)]"
                style={{ transformStyle: 'preserve-3d' }}
              />

              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 rounded-[24px] border border-[#e5d7c6] bg-[rgba(255,255,255,0.88)] px-5 py-4 shadow-[0_14px_34px_rgba(42,27,12,0.08)]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c837b]">{t('hero.startingFrom')}</p>
                <p className="text-xl font-semibold text-[#221c18]">€50<span className="ml-1 text-sm font-normal text-[#726760]">/day</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#8c837b]">{t('hero.scrollHint')}</span>
        <div className="flex h-10 w-6 justify-center rounded-full border border-[#d9c6af] pt-2">
          <div className="h-3 w-1.5 rounded-full bg-[#b18b5a]/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
