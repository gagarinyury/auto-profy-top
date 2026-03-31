import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: 'contact.phone',
    value: '+33 7 55 20 97 58',
    href: 'tel:+33755209758',
  },
  {
    icon: Mail,
    label: 'contact.email',
    value: 'auto@profy.top',
    href: 'mailto:auto@profy.top',
  },
];

const locations = [
  { name: 'Nice', address: 'Nice Côte d\'Azur Airport (NCE)' },
  { name: 'Cannes', address: 'Cannes City Center' },
  { name: 'Monaco', address: 'Monte-Carlo' },
  { name: 'Menton', address: 'Menton Waterfront' },
];

export function ContactSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-title',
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
        '.contact-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.contact-items',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-32"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="contact-title font-display text-4xl sm:text-5xl font-semibold tracking-[-0.05em] text-[#221c18] mb-4">
            {t('contact.title')}
          </h2>
        </div>

        {/* Contact Info */}
        <div className="contact-items grid sm:grid-cols-2 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="contact-item group flex items-center gap-4 rounded-[26px] border border-[#e5d7c6] bg-[rgba(255,251,246,0.82)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_34px_rgba(42,27,12,0.06)]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2e7d8] transition-colors duration-300 group-hover:bg-[#221c18]">
                <item.icon className="w-6 h-6 text-[#8d6b3f] transition-colors duration-300 group-hover:text-[#fffaf4]" />
              </div>
              <div>
                <p className="mb-1 text-sm text-[#6c635c]">{t(item.label)}</p>
                <p className="text-lg font-medium text-[#221c18]">{item.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Locations */}
        <div className="contact-item">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#221c18]">
            <MapPin className="w-5 h-5 text-[#8d6b3f]" />
            {t('contact.locations')}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((loc, index) => (
              <div
                key={index}
                className="rounded-[22px] border border-[#e5d7c6] bg-[rgba(255,251,246,0.82)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_34px_rgba(42,27,12,0.06)]"
              >
                <p className="font-medium text-[#221c18]">{loc.name}</p>
                <p className="text-sm text-[#6c635c]">{loc.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
