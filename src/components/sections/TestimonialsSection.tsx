import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { testimonials } from '@/data/cars';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { localizeTestimonialDate, localizeTestimonialQuote } from '@/lib/contentLocalization';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsSection() {
  const { t, i18n } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonials-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.testimonials-carousel',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + testimonials.length) % testimonials.length;
      result.push({ ...testimonials[index], position: i });
    }
    return result;
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="overflow-hidden py-20 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="testimonials-title font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.05em] text-[#221c18] mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg lg:text-xl text-[#6c635c]">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Carousel */}
        <div 
          className="testimonials-carousel relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Cards Container */}
          <div className="relative h-[400px] flex items-center justify-center perspective-1000">
            {getVisibleTestimonials().map((testimonial, idx) => {
              const isCenter = testimonial.position === 0;
              const isLeft = testimonial.position === -1;
              const isRight = testimonial.position === 1;
              const localizedQuote = localizeTestimonialQuote(testimonial.quote, i18n.language);
              const localizedDate = localizeTestimonialDate(testimonial.date, i18n.language);

              return (
                <div
                  key={`${testimonial.id}-${idx}`}
                  className={`absolute w-full max-w-md transition-all duration-500 ease-out ${
                    isCenter
                      ? 'z-20 scale-100 opacity-100'
                      : 'z-10 scale-85 opacity-50'
                  }`}
                  style={{
                    transform: `
                      translateX(${testimonial.position * 120}%) 
                      rotateY(${isLeft ? 15 : isRight ? -15 : 0}deg)
                      translateZ(${isCenter ? 0 : -100}px)
                    `,
                  }}
                >
                  <div className="rounded-[30px] border border-[#e5d7c6] bg-[rgba(255,251,246,0.86)] p-8 shadow-[0_20px_44px_rgba(42,27,12,0.06)]">
                    {/* Quote Icon */}
                    <Quote className="mb-4 h-10 w-10 text-[#b18b5a]/30" />

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? 'fill-[#b18b5a] text-[#b18b5a]'
                              : 'text-[#e6d9ca]'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="mb-6 text-[17px] leading-relaxed text-[#221c18]">
                      "{localizedQuote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8d6b3f] to-[#d4bea0] text-lg font-semibold text-white">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-[#221c18]">{testimonial.name}</p>
                        <p className="text-sm text-[#6c635c]">
                          {testimonial.carRented} • {localizedDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrev}
              className="h-12 w-12 rounded-full border-[#e5d7c6] bg-[rgba(255,251,246,0.82)] hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(idx);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'bg-[#8d6b3f] w-8'
                      : 'bg-[#e6d9ca] hover:bg-[#c6b19a]'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="h-12 w-12 rounded-full border-[#e5d7c6] bg-[rgba(255,251,246,0.82)] hover:bg-white"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
