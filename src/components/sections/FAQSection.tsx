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
import { localizeFaqAnswer, localizeFaqQuestion } from '@/lib/contentLocalization';
import { MessageCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FAQSection() {
  const { t, i18n } = useTranslation();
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
      className="py-20 lg:py-32"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 lg:gap-16">
          {/* Left Column - Title */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="faq-title font-display text-4xl sm:text-5xl font-semibold tracking-[-0.05em] text-[#221c18] mb-4">
              {t('faq.title')}
            </h2>
            <p className="mb-6 text-lg text-[#6c635c]">
              {t('faq.subtitle')}
            </p>
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="rounded-full border-[#d9c3a5] bg-[rgba(255,250,244,0.72)] text-[#221c18] hover:bg-white"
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
                  className="faq-accordion rounded-[24px] border border-[#e5d7c6] bg-[rgba(255,251,246,0.86)] px-6 shadow-[0_14px_30px_rgba(42,27,12,0.04)] transition-shadow duration-300 data-[state=open]:shadow-[0_20px_36px_rgba(42,27,12,0.06)]"
                >
                  <AccordionTrigger className="py-5 text-left text-[16px] font-medium text-[#221c18] hover:no-underline [&[data-state=open]>svg]:rotate-180">
                    {localizeFaqQuestion(faq.question, i18n.language)}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-[#6c635c]">
                    {localizeFaqAnswer(faq.answer, i18n.language)}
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
