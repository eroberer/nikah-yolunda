import React, { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, subDays, isBefore, isAfter, startOfDay, differenceInDays } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const HealthReportCalculator: React.FC = () => {
  const [weddingDate, setWeddingDate] = useState<Date | undefined>(undefined);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDaySelect = (date: Date | undefined) => {
    if (date) {
      setWeddingDate(startOfDay(date));
      setIsCalendarOpen(false);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } else {
      setWeddingDate(undefined);
    }
  };

  const calculateReportDateRange = () => {
    if (!weddingDate) return null;
    const earliestDate = subDays(weddingDate, 180);
    return { earliestDate };
  };

  const range = calculateReportDateRange();
  const today = startOfDay(new Date());

  const canGetReportToday = range ? 
    (isAfter(today, range.earliestDate) || today.getTime() === range.earliestDate.getTime()) && 
    (isBefore(today, weddingDate!) || today.getTime() === weddingDate!.getTime()) 
    : false;

  const daysUntilReport = range ? differenceInDays(range.earliestDate, today) : 0;
  
  // En yakın tarih hesabı (Sonuç takvimi için)
  const initialResultMonth = range 
    ? (isBefore(range.earliestDate, today) ? today : range.earliestDate) 
    : today;

  return (
    <div className="flex flex-col gap-6">
      {/* Selection Section */}
      <motion.section 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-900/5 flex flex-col items-center relative z-20"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-accent/10 p-2.5 rounded-xl">
            <CalendarIcon className="w-5 h-5 text-accent" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Nikah Tarihinizi Seçin</h2>
        </div>
        
        <AnimatePresence>
          {isCalendarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-gray-900/5 backdrop-blur-[1.5px] rounded-[2rem]"
              onClick={() => setIsCalendarOpen(false)}
            />
          )}
        </AnimatePresence>
        
        <div className="relative z-40 flex flex-col items-center w-full" ref={calendarRef}>
          <button
            onClick={() => {
              const newState = !isCalendarOpen;
              setIsCalendarOpen(newState);
              if (newState) {
                setTimeout(() => {
                  calendarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 150);
              }
            }}
            className="flex items-center gap-3 bg-white border border-gray-200 hover:border-accent hover:ring-2 hover:ring-accent/20 transition-all font-medium text-gray-800 rounded-2xl px-6 py-4 shadow-sm min-w-[280px] justify-between"
          >
            <span className="text-lg">
              {weddingDate ? format(weddingDate, 'dd MMMM yyyy', { locale: tr }) : 'Tarih Seçiniz...'}
            </span>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>

          <AnimatePresence>
            {isCalendarOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.2 }}
                  className="absolute top-[calc(100%+12px)] inset-x-0 mx-auto w-max max-w-[90vw] sm:max-w-none bg-white p-4 sm:p-5 rounded-3xl shadow-2xl border border-gray-100 z-50 origin-top flex justify-center overflow-x-auto"
              >
                <DayPicker
                  mode="single"
                  selected={weddingDate}
                  onSelect={handleDaySelect}
                  locale={tr}
                  disabled={[{ before: today }]}
                  showOutsideDays
                  className="font-sans"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Results Section */}
      <AnimatePresence>
        {range && weddingDate && (
          <motion.div
            ref={resultsRef}
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden p-3 -m-3"
          >
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-900/5 relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12">
              
              {/* Result Texts */}
              <div className="flex flex-col justify-center space-y-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    En Erken Rapor Tarihi
                  </h3>
                  <div className="text-3xl font-bold text-gray-800 tracking-tight flex flex-col gap-2">
                    <span>{format(range.earliestDate, 'dd MMMM yyyy', { locale: tr })}</span>
                    {daysUntilReport > 0 ? (
                      <span className="text-sm font-medium text-amber-600 bg-amber-50 border border-amber-100 self-start px-3 py-1.5 rounded-full">
                        {daysUntilReport} gün sonra alınabilir
                      </span>
                    ) : (
                      <span className="text-sm font-semibold text-accent bg-accent/10 border border-accent/20 self-start px-3 py-1.5 rounded-full flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Randevu alınabilir
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-gray-500 mt-3">
                    Bu tarihten önce alınan raporlar nikah gününüzde 180 günlük sınır aşıldığı için geçersiz sayılır. Sağlık raporları 180 gün (6 ay) geçerlidir.
                  </p>
                </div>

                <div className={`p-4 rounded-2xl flex gap-4 border ${canGetReportToday ? 'bg-accent/5 border-accent/20' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="mt-0.5">
                    {canGetReportToday ? (
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                    ) : (
                      <Clock className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${canGetReportToday ? 'text-accent-hover' : 'text-gray-700'}`}>
                      {canGetReportToday ? 'Şu An Rapor Alabilirsiniz' : 'Rapor Alma Dönemi Bekleniyor'}
                    </h4>
                    <p className={`text-sm mt-1 leading-relaxed ${canGetReportToday ? 'text-green-700/80' : 'text-gray-500'}`}>
                      {canGetReportToday 
                        ? 'Seçtiğiniz nikah tarihi için istenilen 180 günlük periyodun içindesiniz. Aile Hekiminize veya sağlık kuruluşuna başvurabilirsiniz.'
                        : 'Nikah tarihinize 180 günden fazla zaman var. Takvime kaydedin ve raporunuzu yeşil ile işaretli tarihlerde alın.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Result Calendar View */}
              <div className="flex flex-col items-center lg:border-l lg:border-gray-100 lg:pl-12">
                <hr className="w-full border-t border-gray-100 mb-6 lg:hidden" />
                <p className="text-sm font-medium text-gray-500 mb-4 self-start lg:self-center text-center">
                  Geçerli Rapor Tarih Aralığı
                </p>
                <div className="bg-white p-2 sm:p-4 rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex justify-center opacity-95">
                  <DayPicker
                    key={weddingDate.getTime()}
                    mode="single"
                    selected={weddingDate}
                    defaultMonth={initialResultMonth}
                    locale={tr}
                    showOutsideDays
                    className="font-sans"
                    modifiers={
                      range ? {
                        validRange: [{ from: range.earliestDate, to: weddingDate }],
                        earliestDate: range.earliestDate,
                        today: today
                      } : {}
                    }
                    modifiersClassNames={{
                      validRange: 'bg-accent/10 text-accent-dark font-medium',
                      earliestDate: 'bg-emerald-600 text-white font-bold rounded-full relative z-10 hover:bg-emerald-700',
                      today: 'text-accent font-bold ring-2 ring-accent ring-inset rounded-full'
                    }}
                  />
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
