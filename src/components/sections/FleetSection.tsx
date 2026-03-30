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
      className="py-20 lg:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="fleet-title text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1D1D1F] tracking-tight mb-4">
            {t('fleet.title')}
          </h2>
          <p className="fleet-subtitle text-lg lg:text-xl text-[#86868B]">
            {t('fleet.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="fleet-filter mb-10">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={selectedCategory === cat.value ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(cat.value)}
                className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-[#1D1D1F] text-white hover:bg-[#333]'
                    : 'border-[#1D1D1F]/20 text-[#1D1D1F] hover:bg-[#1D1D1F]/5'
                }`}
              >
                {t(cat.label)}
              </Button>
            ))}
          </div>

          {/* Price Filter */}
          <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-[#1D1D1F]">{t('fleet.priceRange')}</span>
              <span className="text-sm text-[#86868B]">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
            <p className="text-lg text-[#86868B]">No vehicles found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('all');
                setPriceRange([0, 1000]);
              }}
              className="mt-4 rounded-full"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
