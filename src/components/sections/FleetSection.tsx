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
  { value: 'cargoVan', label: 'fleet.filters.cargoVans' },
  { value: 'passengerVan', label: 'fleet.filters.passengerVans' },
  { value: 'economy', label: 'fleet.filters.economy' },
  { value: 'scooter', label: 'fleet.filters.scooters' },
];

const maxDailyPrice = Math.ceil(
  Math.max(...cars.map((car) => car.pricing['1-3'])) / 50,
) * 50;

const defaultPriceRange: [number, number] = [0, maxDailyPrice];

export function FleetSection() {
  const { t, i18n } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<CarCategory | 'all'>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>(defaultPriceRange);
  const [filteredCars, setFilteredCars] = useState<Car[]>(() => (
    [...cars].sort((a, b) => b.pricing['1-3'] - a.pricing['1-3'])
  ));
  const hasActiveFilters = selectedCategory !== 'all'
    || priceRange[0] !== defaultPriceRange[0]
    || priceRange[1] !== defaultPriceRange[1];

  const formatPrice = (value: number) => new Intl.NumberFormat(
    i18n.language === 'fr' ? 'fr-FR' : i18n.language === 'ru' ? 'ru-RU' : 'en-US',
    {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    },
  ).format(value);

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
      className="py-20 lg:py-24"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-5xl">
          <div className="mb-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
            <div>
              <h2 className="fleet-title font-display text-4xl font-semibold tracking-[-0.05em] text-[#221c18] sm:text-5xl lg:text-[3.25rem]">
                {t('fleet.title')}
              </h2>
              <p className="fleet-subtitle mt-3 max-w-2xl text-base leading-relaxed text-[#6c635c] lg:text-lg">
                {t('fleet.subtitle')}
              </p>
            </div>

            <div className="fleet-filter rounded-[28px] border border-[#e7dbc9] bg-[rgba(255,251,246,0.88)] p-4 shadow-[0_14px_40px_rgba(43,29,12,0.05)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9f8a73]">
                    {t('fleet.priceRange')}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#221c18]">
                    {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                  </p>
                </div>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSelectedCategory('all');
                      setPriceRange(defaultPriceRange);
                    }}
                    className="h-auto rounded-full px-3 py-1.5 text-xs font-medium text-[#6c635c] hover:bg-[#f3ece3] hover:text-[#221c18]"
                  >
                    {t('fleet.clearFilters')}
                  </Button>
                )}
              </div>
              <Slider
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                max={maxDailyPrice}
                step={50}
                className="mt-4 w-full"
              />
            </div>
          </div>

          <div className="fleet-filter overflow-x-auto pb-2">
            <div className="flex min-w-max gap-2.5">
              {categories.map((cat) => (
                <Button
                  key={cat.value}
                  variant={selectedCategory === cat.value ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all duration-300 ${
                    selectedCategory === cat.value
                      ? 'bg-[#1d1814] text-[#fffaf4] shadow-[0_12px_24px_rgba(37,24,12,0.10)] hover:bg-[#1d1814]'
                      : 'border-[#e4d7c7] bg-[rgba(255,255,255,0.7)] text-[#665d56] hover:border-[#d9c8b2] hover:bg-white'
                  }`}
                >
                  {t(cat.label)}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 text-sm text-[#7a6e64] sm:flex-row sm:items-center sm:justify-between">
            <p>{t('fleet.results', { count: filteredCars.length })}</p>
            <p>{t('fleet.sortedByPrice')}</p>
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
                setPriceRange(defaultPriceRange);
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
