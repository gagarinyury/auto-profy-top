import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Calendar, CheckCircle, Car } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Search,
    title: 'howItWorks.steps.step1.title',
    description: 'howItWorks.steps.step1.description',
    color: '#0071E3',
  },
  {
    icon: Calendar,
    title: 'howItWorks.steps.step2.title',
    description: 'howItWorks.steps.step2.description',
    color: '#34C759',
  },
  {
    icon: CheckCircle,
    title: 'howItWorks.steps.step3.title',
    description: 'howItWorks.steps.step3.description',
    color: '#D4AF37',
  },
  {
    icon: Car,
    title: 'howItWorks.steps.step4.title',
    description: 'howItWorks.steps.step4.description',
    color: '#AF52DE',
  },
];

export function HowItWorksSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.hiw-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.hiw-subtitle',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          delay: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Steps animation
      gsap.fromTo(
        '.hiw-step',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.hiw-steps',
            start: 'top 80%',
          },
        }
      );

      // Connector line animation
      gsap.fromTo(
        '.hiw-connector',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hiw-steps',
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="hiw-title text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1D1D1F] tracking-tight mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="hiw-subtitle text-lg lg:text-xl text-[#86868B]">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* Steps */}
        <div className="hiw-steps relative">
          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-0.5 bg-[#E8E8ED]">
            <div className="hiw-connector h-full bg-gradient-to-r from-[#0071E3] via-[#34C759] to-[#D4AF37] origin-left" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="hiw-step relative flex flex-col items-center text-center"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[120px] font-bold text-[#F5F5F7] leading-none -z-10 select-none">
                  {index + 1}
                </div>

                {/* Icon */}
                <div
                  className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 hover:scale-110"
                  style={{ backgroundColor: `${step.color}15` }}
                >
                  <step.icon className="w-10 h-10" style={{ color: step.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[#1D1D1F] mb-3">
                  {t(step.title)}
                </h3>
                <p className="text-[15px] text-[#86868B] leading-relaxed max-w-[240px]">
                  {t(step.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
