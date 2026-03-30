import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { testimonials } from '@/data/cars';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsSection() {
  const { t } = useTranslation();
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
      className="py-20 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="testimonials-title text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1D1D1F] tracking-tight mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg lg:text-xl text-[#86868B]">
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
                  <div className="bg-[#F5F5F7] rounded-3xl p-8 shadow-lg">
                    {/* Quote Icon */}
                    <Quote className="w-10 h-10 text-[#0071E3]/20 mb-4" />

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? 'fill-[#D4AF37] text-[#D4AF37]'
                              : 'text-[#E8E8ED]'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-[17px] text-[#1D1D1F] leading-relaxed mb-6">
                      "{testimonial.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0071E3] to-[#D4AF37] flex items-center justify-center text-white font-semibold text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-[#1D1D1F]">{testimonial.name}</p>
                        <p className="text-sm text-[#86868B]">
                          {testimonial.carRented} • {testimonial.date}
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
              className="w-12 h-12 rounded-full border-[#E8E8ED] hover:bg-[#F5F5F7]"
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
                      ? 'bg-[#0071E3] w-8'
                      : 'bg-[#E8E8ED] hover:bg-[#86868B]'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="w-12 h-12 rounded-full border-[#E8E8ED] hover:bg-[#F5F5F7]"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
