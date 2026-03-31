import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Car } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { localizeCarColor, localizeCarFeature } from '@/lib/contentLocalization';
import { resolveCarImages } from '@/lib/carImages';
import { Users, Settings2, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface CarCardProps {
  car: Car;
}

const categoryColors: Record<string, string> = {
  convertible: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  suv: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  sedan: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  cargoVan: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  passengerVan: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  economy: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
  scooter: 'bg-[#f2e7d8] text-[#8d6b3f] ring-1 ring-[#e2d1bd]',
};

const categoryLabelKeys: Record<string, string> = {
  convertible: 'fleet.filters.convertibles',
  suv: 'fleet.filters.suvs',
  sedan: 'fleet.filters.sedans',
  cargoVan: 'fleet.filters.cargoVans',
  passengerVan: 'fleet.filters.passengerVans',
  economy: 'fleet.filters.economy',
  scooter: 'fleet.filters.scooters',
};

const fuelIcons: Record<string, string> = {
  petrol: '⛽',
  diesel: '🛢️',
  electric: '⚡',
};

export function CarCard({ car }: CarCardProps) {
  const { t, i18n } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [dialogImageIndex, setDialogImageIndex] = useState(0);
  const images = resolveCarImages(car.images);
  const localizedColor = localizeCarColor(car.color, i18n.language);

  const nextImage = (e: React.MouseEvent, isDialog = false) => {
    e.stopPropagation();
    if (isDialog) {
      setDialogImageIndex((prev) => (prev + 1) % images.length);
    } else {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = (e: React.MouseEvent, isDialog = false) => {
    e.stopPropagation();
    if (isDialog) {
      setDialogImageIndex((prev) => (prev - 1 + images.length) % images.length);
    } else {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="car-card group cursor-pointer overflow-hidden rounded-[30px] border border-[#e5d7c6] bg-[rgba(255,253,249,0.92)] shadow-[0_18px_40px_rgba(42,27,12,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(42,27,12,0.09)]">
          {/* Image Container with Slider */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#f2e8db_100%)]">
            <img
              src={images[currentImageIndex]}
              alt={car.name}
              loading="lazy"
              decoding="async"
              width={1536}
              height={1024}
              className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            
            {/* Image Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => prevImage(e)}
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5d7c6] bg-[rgba(255,255,255,0.88)] opacity-0 backdrop-blur-sm transition-opacity duration-300 hover:bg-white group-hover:opacity-100"
                >
                  <ChevronLeft className="w-5 h-5 text-[#221c18]" />
                </button>
                <button
                  onClick={(e) => nextImage(e)}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5d7c6] bg-[rgba(255,255,255,0.88)] opacity-0 backdrop-blur-sm transition-opacity duration-300 hover:bg-white group-hover:opacity-100"
                >
                  <ChevronRight className="w-5 h-5 text-[#221c18]" />
                </button>
              </>
            )}

            {/* Image Dots */}
            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentImageIndex ? 'bg-[#8d6b3f] w-4' : 'bg-white/75'
                    }`}
                  />
                ))}
              </div>
            )}

            <Badge
              className={`absolute left-4 top-4 border-0 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${categoryColors[car.category]}`}
            >
              {t(categoryLabelKeys[car.category])}
            </Badge>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-2">
              <h3 className="line-clamp-1 flex-1 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.04em] text-[#221c18]">
                {car.name}
              </h3>
            </div>
            
            {/* Year and Color */}
            <p className="mb-4 text-xs uppercase tracking-[0.14em] text-[#83786f]">
              {car.year} • {localizedColor}
            </p>

            {/* Specs */}
            <div className="mb-5 flex items-center gap-4 text-[13px] text-[#6c635c]">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{car.seats} {t('fleet.seats')}</span>
              </div>
              <div className="flex items-center gap-1">
                <Settings2 className="w-4 h-4" />
                <span>{car.transmission === 'automatic' ? t('fleet.automatic') : t('fleet.manual')}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>{fuelIcons[car.fuel]}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end justify-between">
              <div>
                <p className="mb-1 text-[11px] uppercase tracking-[0.16em] text-[#8d8277]">{t('fleet.from')}</p>
                <p className="text-2xl font-semibold text-[#221c18]">
                  €{car.pricing['1-3']}
                  <span className="text-sm font-normal text-[#726760]">{t('fleet.perDay')}</span>
                </p>
              </div>
              <Button
                size="sm"
                className="rounded-full bg-[#1d1814] px-4 text-[#fffaf4] opacity-100 transition-all duration-300 hover:bg-[#17120f] sm:opacity-0 sm:group-hover:opacity-100"
              >
                {t('fleet.viewDetails')}
              </Button>
            </div>
          </div>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-[32px] border-[#e5d7c6] bg-[#fffaf4]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#221c18]">{car.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Image Slider */}
          <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[#eadfce] bg-[linear-gradient(180deg,#fffdf9_0%,#f3e8db_100%)]">
            <img
              src={images[dialogImageIndex]}
              alt={car.name}
              decoding="async"
              width={1536}
              height={1024}
              className="w-full h-full object-contain p-6"
            />
            
            {/* Dialog Image Navigation */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => prevImage(e, true)}
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5d7c6] bg-[rgba(255,255,255,0.92)] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronLeft className="w-6 h-6 text-[#221c18]" />
                </button>
                <button
                  onClick={(e) => nextImage(e, true)}
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5d7c6] bg-[rgba(255,255,255,0.92)] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronRight className="w-6 h-6 text-[#221c18]" />
                </button>
                
                {/* Dialog Image Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDialogImageIndex(idx);
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx === dialogImageIndex ? 'bg-[#8d6b3f] w-6' : 'bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Details */}
          <div>
            <Badge className={`${categoryColors[car.category]} border-0 mb-4`}>
              {t(categoryLabelKeys[car.category])}
            </Badge>

            {/* Year and Color */}
            <p className="mb-4 text-sm text-[#6c635c]">
              {car.year} • {localizedColor}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="rounded-xl bg-[#f7efe5] p-3">
                <p className="text-xs text-[#6c635c]">{t('fleet.seats')}</p>
                <p className="text-lg font-semibold">{car.seats}</p>
              </div>
              <div className="rounded-xl bg-[#f7efe5] p-3">
                <p className="text-xs text-[#6c635c]">{t('fleet.transmission')}</p>
                <p className="text-lg font-semibold">
                  {car.transmission === 'automatic' ? t('fleet.automatic') : t('fleet.manual')}
                </p>
              </div>
              <div className="rounded-xl bg-[#f7efe5] p-3">
                <p className="text-xs text-[#6c635c]">{t('fleet.fuel')}</p>
                <p className="text-lg font-semibold capitalize">{car.fuel}</p>
              </div>
              {car.deposit && (
                <div className="rounded-xl bg-[#f7efe5] p-3">
                  <p className="text-xs text-[#6c635c]">{t('carDetail.deposit')}</p>
                  <p className="text-lg font-semibold">€{car.deposit}</p>
                </div>
              )}
            </div>

            {/* Pricing Tiers */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-[#1D1D1F] mb-3">{t('carDetail.pricing')}</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#6c635c]">1-3 {t('carDetail.days')}</span>
                  <span className="font-medium">€{car.pricing['1-3']}/{t('carDetail.day')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#6c635c]">4-7 {t('carDetail.days')}</span>
                  <span className="font-medium">€{car.pricing['4-7']}/{t('carDetail.day')}</span>
                </div>
                {car.pricing['8-15'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6c635c]">8-15 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['8-15']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['16-23'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6c635c]">16-23 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['16-23']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['24-30'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6c635c]">24-30 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['24-30']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['1month'] && (
                  <div className="mt-2 flex justify-between border-t border-[#e5d7c6] pt-2 text-sm">
                    <span className="text-[#6c635c]">1 {t('carDetail.month')}</span>
                    <span className="font-medium text-[#8d6b3f]">€{car.pricing['1month']}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Features */}
            {car.features && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[#1D1D1F] mb-3">{t('carDetail.features')}</h4>
                <div className="flex flex-wrap gap-2">
                  {car.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-[#f7efe5] px-3 py-1 text-xs text-[#6c635c]"
                    >
                      {localizeCarFeature(feature, i18n.language)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={scrollToBooking}
              className="w-full rounded-full bg-[#1d1814] py-6 text-[#fffaf4] hover:bg-[#17120f]"
            >
              {t('fleet.bookNow')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
