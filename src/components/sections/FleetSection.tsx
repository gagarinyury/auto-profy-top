import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { cars } from '@/data/cars';
import type { Car, CarCategory } from '@/types';
import { CarCard } from '@/components/car/CarCard';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories: { value: CarCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'fleet.filters.all' },
  { value: 'convertible', label: 'fleet.filters.convertibles' },
  { value: 'suv', label: 'fleet.filters.suvs' },
  { value: 'sedan', label: 'fleet.filters.sedans' },
  { value: 'van', label: 'fleet.filters.vans' },
  { value: 'economy', label: 'fleet.filters.economy' },
  { value: 'scooter', label: 'fleet.filters.scooters' },
];

export function FleetSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<CarCategory | 'all'>('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [filteredCars, setFilteredCars] = useState<Car[]>(() => (
    [...cars].sort((a, b) => b.pricing['1-3'] - a.pricing['1-3'])
  ));

  useEffect(() => {
    const filtered = cars
      .filter((car) => {
        const categoryMatch = selectedCategory === 'all' || car.category === selectedCategory;
        const minPrice = car.pricing['1-3'];
        const priceMatch = minPrice >= priceRange[0] && minPrice <= priceRange[1];
        return categoryMatch && priceMatch;
      })
      .sort((a, b) => b.pricing['1-3'] - a.pricing['1-3']);

    setFilteredCars(filtered);
  }, [selectedCategory, priceRange]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.fleet-title',
        { y: 60, opacity: 0 },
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
        '.fleet-subtitle',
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

      // Filter animation
      gsap.fromTo(
        '.fleet-filter',
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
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

  // Animate cards when filtered
  useEffect(() => {
    const cards = document.querySelectorAll('.car-card');
    gsap.fromTo(
      cards,
      { scale: 0.9, opacity: 0, y: 60 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'expo.out',
      }
    );
  }, [filteredCars]);

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="eyebrow mb-5">
            <span className="h-2 w-2 rounded-full bg-[#b18b5a]" />
            {t('fleet.kicker')}
          </div>
          <h2 className="fleet-title font-display text-4xl font-semibold tracking-[-0.05em] text-[#221c18] sm:text-5xl lg:text-[3.7rem] mb-4">
            {t('fleet.title')}
          </h2>
          <p className="fleet-subtitle text-lg text-[#6c635c] lg:text-xl">
            {t('fleet.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="fleet-filter mb-12 rounded-[32px] border border-[#e5d7c6] bg-[rgba(255,250,244,0.76)] p-5 shadow-[0_18px_45px_rgba(43,29,12,0.05)] sm:p-6">
          {/* Category Filter */}
          <div className="mb-6 flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={selectedCategory === cat.value ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(cat.value)}
                className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-[#1d1814] text-[#fffaf4] shadow-[0_12px_24px_rgba(37,24,12,0.12)] hover:bg-[#1d1814]'
                    : 'border-[#e4d7c7] bg-[rgba(255,255,255,0.72)] text-[#665d56] hover:bg-white'
                }`}
              >
                {t(cat.label)}
              </Button>
            ))}
          </div>

          {/* Price Filter */}
          <div className="mx-auto max-w-md rounded-[26px] border border-[#eadfce] bg-[#fcf8f2] p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-[#221c18]">{t('fleet.priceRange')}</span>
              <span className="text-sm text-[#6c635c]">
                €{priceRange[0]} - €{priceRange[1]}
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              step={50}
              className="w-full"
            />
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
            />
          ))}
        </div>

        {/* No results */}
        {filteredCars.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-[#6c635c]">{t('fleet.empty')}</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('all');
                setPriceRange([0, 1000]);
              }}
              className="mt-4 rounded-full border-[#d9c3a5] bg-[rgba(255,250,244,0.72)] text-[#221c18] hover:bg-white"
            >
              {t('fleet.clearFilters')}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
