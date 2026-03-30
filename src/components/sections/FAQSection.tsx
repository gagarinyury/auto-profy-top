import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { faqs } from '@/data/cars';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FAQSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-title',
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
        '.faq-accordion',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.faq-accordion',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 lg:gap-16">
          {/* Left Column - Title */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="faq-title text-4xl sm:text-5xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
              {t('faq.title')}
            </h2>
            <p className="text-lg text-[#86868B] mb-6">
              {t('faq.subtitle')}
            </p>
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="rounded-full border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3] hover:text-white"
            >
              <MessageCircle className="mr-2 w-4 h-4" />
              {t('faq.contact')}
            </Button>
          </div>

          {/* Right Column - Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="faq-accordion bg-white rounded-2xl px-6 border-0 shadow-sm data-[state=open]:shadow-md transition-shadow duration-300"
                >
                  <AccordionTrigger className="text-left text-[16px] font-medium text-[#1D1D1F] hover:no-underline py-5 [&[data-state=open]>svg]:rotate-180">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-[#86868B] leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
