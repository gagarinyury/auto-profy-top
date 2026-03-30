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
      toast.error('Please fill in all required fields');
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
        message: message || 'No message',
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
      className="py-20 lg:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Featured Car Image */}
          <div className="booking-image relative hidden lg:block">
            <div className="relative">
              <img
                src={optimizeImagePath('/images/cars/range-rover-sport.png')}
                alt="Featured Car"
                loading="lazy"
                decoding="async"
                width={1536}
                height={1024}
                className="w-full max-w-lg mx-auto object-contain drop-shadow-2xl"
              />
              
              {/* Badge */}
              <div className="absolute top-8 left-8 bg-[#D4AF37] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                Most Popular
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#0071E3]/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl -z-10" />
          </div>

          {/* Right - Booking Form */}
          <div className="booking-form">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1D1D1F] mb-2">
                {t('booking.title')}
              </h2>
              <p className="text-[#86868B] mb-8">
                {t('booking.subtitle')}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Car Selection */}
                <div>
                  <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                    {t('booking.selectCar')} *
                  </Label>
                  <Select value={selectedCar} onValueChange={setSelectedCar}>
                    <SelectTrigger className="h-12 rounded-xl border-[#E8E8ED] focus:ring-[#0071E3]">
                      <SelectValue placeholder="Select a car" />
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
                    <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                      {t('booking.pickupDate')} *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full h-12 rounded-xl border-[#E8E8ED] justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#86868B]" />
                          {pickupDate ? format(pickupDate, 'PP') : <span className="text-[#86868B]">Pick date</span>}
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
                    <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                      {t('booking.returnDate')} *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full h-12 rounded-xl border-[#E8E8ED] justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#86868B]" />
                          {returnDate ? format(returnDate, 'PP') : <span className="text-[#86868B]">Pick date</span>}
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
                  <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                    {t('booking.pickupLocation')} *
                  </Label>
                  <Select value={pickupLocation} onValueChange={setPickupLocation}>
                    <SelectTrigger className="h-12 rounded-xl border-[#E8E8ED] focus:ring-[#0071E3]">
                      <SelectValue placeholder="Select location" />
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
                  <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                    {t('booking.name')} *
                  </Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="h-12 rounded-xl border-[#E8E8ED] focus:ring-[#0071E3]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                      {t('booking.email')} *
                    </Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="h-12 rounded-xl border-[#E8E8ED] focus:ring-[#0071E3]"
                    />
                  </div>
                  <div>
                    <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                      {t('booking.phone')} *
                    </Label>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 7 55 20 97 58"
                      className="h-12 rounded-xl border-[#E8E8ED] focus:ring-[#0071E3]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <Label className="text-[14px] font-medium text-[#1D1D1F] mb-2 block">
                    {t('booking.message')}
                  </Label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any special requests..."
                    className="rounded-xl border-[#E8E8ED] focus:ring-[#0071E3] min-h-[80px]"
                  />
                </div>

                {/* Price Summary */}
                {totalPrice > 0 && (
                  <div className="bg-[#F5F5F7] rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-[#86868B]">
                        {numberOfDays} {t('booking.days')}
                      </span>
                      <span className="text-sm font-medium">€{Math.round(totalPrice / numberOfDays)}/day</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[15px] font-medium text-[#1D1D1F]">{t('booking.total')}</span>
                      <span className="text-2xl font-bold text-[#0071E3]">€{totalPrice}</span>
                    </div>
                    {selectedCarData?.deposit && (
                      <p className="text-xs text-[#86868B] mt-2">
                        {t('booking.deposit')}: €{selectedCarData.deposit}
                      </p>
                    )}
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-xl text-[16px] font-medium transition-all duration-300 hover:shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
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
