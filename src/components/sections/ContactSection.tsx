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
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="contact-title text-4xl sm:text-5xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
            {t('contact.title')}
          </h2>
        </div>

        {/* Contact Info */}
        <div className="contact-items grid sm:grid-cols-2 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="contact-item flex items-center gap-4 p-6 bg-[#F5F5F7] rounded-2xl hover:bg-[#0071E3]/5 transition-colors duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#0071E3]/10 flex items-center justify-center group-hover:bg-[#0071E3] transition-colors duration-300">
                <item.icon className="w-6 h-6 text-[#0071E3] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm text-[#86868B] mb-1">{t(item.label)}</p>
                <p className="text-lg font-medium text-[#1D1D1F]">{item.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Locations */}
        <div className="contact-item">
          <h3 className="text-lg font-semibold text-[#1D1D1F] mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#0071E3]" />
            {t('contact.locations')}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((loc, index) => (
              <div
                key={index}
                className="p-4 bg-[#F5F5F7] rounded-xl hover:shadow-md transition-shadow duration-300"
              >
                <p className="font-medium text-[#1D1D1F]">{loc.name}</p>
                <p className="text-sm text-[#86868B]">{loc.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
