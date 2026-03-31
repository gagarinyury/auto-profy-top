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
    color: '#8d6b3f',
  },
  {
    icon: Calendar,
    title: 'howItWorks.steps.step2.title',
    description: 'howItWorks.steps.step2.description',
    color: '#9a7d55',
  },
  {
    icon: CheckCircle,
    title: 'howItWorks.steps.step3.title',
    description: 'howItWorks.steps.step3.description',
    color: '#6f6458',
  },
  {
    icon: Car,
    title: 'howItWorks.steps.step4.title',
    description: 'howItWorks.steps.step4.description',
    color: '#b18b5a',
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
      className="py-20 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="hiw-title font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.05em] text-[#221c18] mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="hiw-subtitle text-lg lg:text-xl text-[#6c635c]">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* Steps */}
        <div className="hiw-steps relative">
          {/* Connector line (desktop only) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-24 hidden h-px bg-[#e5d7c6] lg:block">
            <div className="hiw-connector h-full origin-left bg-gradient-to-r from-[#d9c3a5] via-[#b18b5a] to-[#8d6b3f]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="hiw-step relative flex flex-col items-center rounded-[28px] border border-[#e5d7c6] bg-[rgba(255,251,246,0.82)] px-6 py-8 text-center shadow-[0_16px_34px_rgba(42,27,12,0.04)]"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 select-none font-display text-[120px] font-semibold leading-none text-[#f3ebdf] -z-10">
                  {index + 1}
                </div>

                {/* Icon */}
                <div
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-[26px] shadow-[0_12px_28px_rgba(42,27,12,0.08)] transition-transform duration-300 hover:scale-105"
                  style={{ backgroundColor: `${step.color}15` }}
                >
                  <step.icon className="w-10 h-10" style={{ color: step.color }} />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-semibold text-[#221c18]">
                  {t(step.title)}
                </h3>
                <p className="max-w-[240px] text-[15px] leading-relaxed text-[#6c635c]">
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
