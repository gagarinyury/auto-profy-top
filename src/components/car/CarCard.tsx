import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Car } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  convertible: 'bg-[#0071E3]/10 text-[#0071E3]',
  suv: 'bg-[#34C759]/10 text-[#34C759]',
  sedan: 'bg-[#5856D6]/10 text-[#5856D6]',
  van: 'bg-[#FF9500]/10 text-[#FF9500]',
  economy: 'bg-[#AF52DE]/10 text-[#AF52DE]',
  scooter: 'bg-[#FF3B30]/10 text-[#FF3B30]',
};

const fuelIcons: Record<string, string> = {
  petrol: '⛽',
  diesel: '🛢️',
  electric: '⚡',
};

export function CarCard({ car }: CarCardProps) {
  const { t } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [dialogImageIndex, setDialogImageIndex] = useState(0);
  const images = resolveCarImages(car.images);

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
        <Card className="car-card group cursor-pointer bg-white rounded-3xl overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-3">
          {/* Image Container with Slider */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED]">
            <img
              src={images[currentImageIndex]}
              alt={car.name}
              loading="lazy"
              decoding="async"
              width={1536}
              height={1024}
              className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            />
            
            {/* Image Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => prevImage(e)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5 text-[#1D1D1F]" />
                </button>
                <button
                  onClick={(e) => nextImage(e)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5 text-[#1D1D1F]" />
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
                      idx === currentImageIndex ? 'bg-[#0071E3] w-4' : 'bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}

            <Badge
              className={`absolute top-4 left-4 ${categoryColors[car.category]} border-0 font-medium`}
            >
              {t(`fleet.filters.${car.category}s`)}
            </Badge>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold text-[#1D1D1F] line-clamp-1 flex-1">
                {car.name}
              </h3>
            </div>
            
            {/* Year and Color */}
            <p className="text-xs text-[#86868B] mb-3">
              {car.year} • {car.color}
            </p>

            {/* Specs */}
            <div className="flex items-center gap-4 mb-4 text-[13px] text-[#86868B]">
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
                <p className="text-xs text-[#86868B] mb-1">{t('fleet.from')}</p>
                <p className="text-2xl font-bold text-[#1D1D1F]">
                  €{car.pricing['1-3']}
                  <span className="text-sm font-normal text-[#86868B]">{t('fleet.perDay')}</span>
                </p>
              </div>
              <Button
                size="sm"
                className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                {t('fleet.viewDetails')}
              </Button>
            </div>
          </div>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">{car.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Image Slider */}
          <div className="relative aspect-square bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED] rounded-2xl overflow-hidden">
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-[#1D1D1F]" />
                </button>
                <button
                  onClick={(e) => nextImage(e, true)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-[#1D1D1F]" />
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
                        idx === dialogImageIndex ? 'bg-[#0071E3] w-6' : 'bg-white/80'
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
              {t(`fleet.filters.${car.category}s`)}
            </Badge>

            {/* Year and Color */}
            <p className="text-sm text-[#86868B] mb-4">
              {car.year} • {car.color}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-[#F5F5F7] rounded-xl p-3">
                <p className="text-xs text-[#86868B]">{t('fleet.seats')}</p>
                <p className="text-lg font-semibold">{car.seats}</p>
              </div>
              <div className="bg-[#F5F5F7] rounded-xl p-3">
                <p className="text-xs text-[#86868B]">{t('fleet.transmission')}</p>
                <p className="text-lg font-semibold">
                  {car.transmission === 'automatic' ? t('fleet.automatic') : t('fleet.manual')}
                </p>
              </div>
              <div className="bg-[#F5F5F7] rounded-xl p-3">
                <p className="text-xs text-[#86868B]">{t('fleet.fuel')}</p>
                <p className="text-lg font-semibold capitalize">{car.fuel}</p>
              </div>
              {car.deposit && (
                <div className="bg-[#F5F5F7] rounded-xl p-3">
                  <p className="text-xs text-[#86868B]">{t('carDetail.deposit')}</p>
                  <p className="text-lg font-semibold">€{car.deposit}</p>
                </div>
              )}
            </div>

            {/* Pricing Tiers */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-[#1D1D1F] mb-3">{t('carDetail.pricing')}</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#86868B]">1-3 {t('carDetail.days')}</span>
                  <span className="font-medium">€{car.pricing['1-3']}/{t('carDetail.day')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#86868B]">4-7 {t('carDetail.days')}</span>
                  <span className="font-medium">€{car.pricing['4-7']}/{t('carDetail.day')}</span>
                </div>
                {car.pricing['8-15'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#86868B]">8-15 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['8-15']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['16-23'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#86868B]">16-23 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['16-23']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['24-30'] && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#86868B]">24-30 {t('carDetail.days')}</span>
                    <span className="font-medium">€{car.pricing['24-30']}/{t('carDetail.day')}</span>
                  </div>
                )}
                {car.pricing['1month'] && (
                  <div className="flex justify-between text-sm border-t border-[#E8E8ED] pt-2 mt-2">
                    <span className="text-[#86868B]">1 {t('carDetail.month')}</span>
                    <span className="font-medium text-[#0071E3]">€{car.pricing['1month']}</span>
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
                      className="text-xs bg-[#F5F5F7] text-[#86868B] px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={scrollToBooking}
              className="w-full bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full py-6"
            >
              {t('fleet.bookNow')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
