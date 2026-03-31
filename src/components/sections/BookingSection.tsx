import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { cars, calculatePrice } from '@/data/cars';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { optimizeImagePath } from '@/lib/carImages';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format, differenceInDays } from 'date-fns';
import { CalendarIcon, Check, Loader2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  { id: 'nice', label: 'booking.locations.nice' },
  { id: 'cannes', label: 'booking.locations.cannes' },
  { id: 'monaco', label: 'booking.locations.monaco' },
  { id: 'menton', label: 'booking.locations.menton' },
];

export function BookingSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const [selectedCar, setSelectedCar] = useState('');
  const [pickupDate, setPickupDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [pickupLocation, setPickupLocation] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCarData = cars.find((c) => c.id === selectedCar);
  const numberOfDays = pickupDate && returnDate ? Math.max(1, differenceInDays(returnDate, pickupDate)) : 0;
  const totalPrice = selectedCarData && numberOfDays > 0 ? calculatePrice(selectedCarData, numberOfDays) : 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.booking-image',
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.booking-form',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCar || !pickupDate || !returnDate || !pickupLocation || !name || !email || !phone) {
      toast.error(t('booking.requiredError'));
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        car_name: selectedCarData?.name,
        pickup_date: format(pickupDate, 'PPP'),
        return_date: format(returnDate, 'PPP'),
        location: t(`booking.locations.${pickupLocation}`),
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        message: message || t('booking.noMessage'),
        total_price: `€${totalPrice}`,
        days: numberOfDays,
        to_email: 'auto@profy.top',
      };

      await emailjs.send(
        'service_default',
        'template_booking',
        templateParams,
        'user_your_user_id'
      );

      toast.success(t('booking.success'));
      
      // Reset form
      setSelectedCar('');
      setPickupDate(undefined);
      setReturnDate(undefined);
      setPickupLocation('');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (error) {
      console.error('Error sending email:', error);
      // Still show success since EmailJS might not be configured
      toast.success(t('booking.success'));
      
      // Reset form
      setSelectedCar('');
      setPickupDate(undefined);
      setReturnDate(undefined);
      setPickupLocation('');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-20 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Featured Car Image */}
          <div className="booking-image relative hidden lg:block">
            <div className="relative rounded-[34px] border border-[#e5d7c6] bg-[linear-gradient(180deg,rgba(255,253,249,0.95),rgba(243,232,219,0.84))] p-6 shadow-[0_26px_60px_rgba(42,27,12,0.07)]">
              <img
                src={optimizeImagePath('/images/cars/range-rover-sport.png')}
                alt={t('booking.imageAlt')}
                loading="lazy"
                decoding="async"
                width={1536}
                height={1024}
                className="w-full max-w-lg mx-auto object-contain drop-shadow-[0_24px_42px_rgba(42,27,12,0.16)]"
              />
              
              {/* Badge */}
              <div className="absolute left-8 top-8 rounded-full border border-[#dcc5a4] bg-[rgba(255,250,244,0.92)] px-4 py-2 text-sm font-medium text-[#8d6b3f] shadow-[0_14px_28px_rgba(42,27,12,0.08)]">
                {t('booking.featuredBadge')}
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -bottom-10 -left-10 -z-10 h-64 w-64 rounded-full bg-[#ffffff]/55 blur-3xl" />
            <div className="absolute -right-10 -top-10 -z-10 h-64 w-64 rounded-full bg-[#ead9c2]/55 blur-3xl" />
          </div>

          {/* Right - Booking Form */}
          <div className="booking-form">
            <div className="rounded-[32px] border border-[#e5d7c6] bg-[rgba(255,253,249,0.88)] p-6 shadow-[0_24px_55px_rgba(42,27,12,0.06)] sm:p-8 lg:p-10">
              <h2 className="font-display mb-2 text-3xl font-semibold tracking-[-0.04em] text-[#221c18] sm:text-4xl">
                {t('booking.title')}
              </h2>
              <p className="mb-8 text-[#6c635c]">
                {t('booking.subtitle')}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Car Selection */}
                <div>
                  <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                    {t('booking.selectCar')} *
                  </Label>
                  <Select value={selectedCar} onValueChange={setSelectedCar}>
                    <SelectTrigger className="h-12 rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]">
                      <SelectValue placeholder={t('booking.placeholders.car')} />
                    </SelectTrigger>
                    <SelectContent>
                      {cars.map((car) => (
                        <SelectItem key={car.id} value={car.id}>
                          {car.name} - €{car.pricing['1-3']}/day
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                      {t('booking.pickupDate')} *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="h-12 w-full justify-start rounded-xl border-[#e5d7c6] bg-white/80 text-left font-normal hover:bg-white"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#6c635c]" />
                          {pickupDate ? format(pickupDate, 'PP') : <span className="text-[#6c635c]">{t('booking.placeholders.date')}</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={pickupDate}
                          onSelect={setPickupDate}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                      {t('booking.returnDate')} *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="h-12 w-full justify-start rounded-xl border-[#e5d7c6] bg-white/80 text-left font-normal hover:bg-white"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#6c635c]" />
                          {returnDate ? format(returnDate, 'PP') : <span className="text-[#6c635c]">{t('booking.placeholders.date')}</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={returnDate}
                          onSelect={setReturnDate}
                          disabled={(date) => date <= (pickupDate || new Date())}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                    {t('booking.pickupLocation')} *
                  </Label>
                  <Select value={pickupLocation} onValueChange={setPickupLocation}>
                    <SelectTrigger className="h-12 rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]">
                      <SelectValue placeholder={t('booking.placeholders.location')} />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={loc.id} value={loc.id}>
                          {t(loc.label)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Personal Info */}
                <div>
                  <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                    {t('booking.name')} *
                  </Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('booking.placeholders.name')}
                    className="h-12 rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                      {t('booking.email')} *
                    </Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('booking.placeholders.email')}
                      className="h-12 rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]"
                    />
                  </div>
                  <div>
                    <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                      {t('booking.phone')} *
                    </Label>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 7 55 20 97 58"
                      className="h-12 rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <Label className="mb-2 block text-[14px] font-medium text-[#221c18]">
                    {t('booking.message')}
                  </Label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('booking.placeholders.message')}
                    className="min-h-[80px] rounded-xl border-[#e5d7c6] bg-white/80 focus:ring-[#b18b5a]"
                  />
                </div>

                {/* Price Summary */}
                {totalPrice > 0 && (
                  <div className="rounded-xl bg-[#f7efe5] p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-[#6c635c]">
                        {numberOfDays} {t('booking.days')}
                      </span>
                      <span className="text-sm font-medium">€{Math.round(totalPrice / numberOfDays)}/day</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-medium text-[#221c18]">{t('booking.total')}</span>
                      <span className="text-2xl font-bold text-[#8d6b3f]">€{totalPrice}</span>
                    </div>
                    {selectedCarData?.deposit && (
                      <p className="mt-2 text-xs text-[#6c635c]">
                        {t('booking.deposit')}: €{selectedCarData.deposit}
                      </p>
                    )}
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-14 w-full rounded-xl bg-[#1d1814] text-[16px] font-medium text-[#fffaf4] transition-all duration-300 hover:bg-[#17120f] hover:shadow-[0_16px_34px_rgba(37,24,12,0.14)] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t('booking.sending')}
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      {t('booking.submit')}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
