import React, { useState } from 'react';
import { MapPin, Building2, ExternalLink, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { districts } from '../utils/districts';

export const DistrictGuide: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('');

  const selectedDistrict = districts.find(d => d.id === selectedId);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-900/5 mt-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500/10 p-2.5 rounded-xl">
            <MapPin className="w-5 h-5 text-blue-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">İlçe Randevu Rehberi</h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="flex flex-col">
          <label htmlFor="district-select" className="text-sm font-medium text-gray-500 mb-2">
            İkamet Ettiğiniz İlçe (İstanbul)
          </label>
          <div className="relative">
            <select
              id="district-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full appearance-none bg-white border border-gray-200 text-gray-800 text-base rounded-2xl pl-4 pr-10 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
            >
              <option value="" disabled>İlçe seçiniz...</option>
              {districts.map(district => (
                <option key={district.id} value={district.id}>
                  {district.name}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="flex border-t border-gray-100 lg:border-t-0 pt-6 lg:pt-0 lg:border-l lg:pl-12 flex-col justify-center min-h-[140px]">
          <AnimatePresence mode="wait">
            {!selectedDistrict ? (
              <motion.div 
                key="empty-district"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center text-gray-400 space-x-3"
              >
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100">
                  <Building2 className="w-4 h-4 text-gray-300" />
                </div>
                <p className="text-sm">Randevu yöntemini görmek için ilçe seçin.</p>
              </motion.div>
            ) : (
              <motion.div 
                key={selectedDistrict.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-5"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-gray-100 text-gray-600 mb-3">
                    {selectedDistrict.name} BELEDİYESİ
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    {selectedDistrict.appointmentType === 'E-DEVLET' ? 'e-Devlet Üzerinden' : 'Belediye Üzerinden'}
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </h3>
                  <p className="text-sm text-gray-500 mt-1.5">
                    {selectedDistrict.appointmentType === 'E-DEVLET' 
                      ? 'Bu ilçe için nikah başvurusu randevuları e-Devlet kapısı üzerinden alınmaktadır. İlgili sayfaya giderek kimlik doğrulamanızla işleme başlayabilirsiniz.'
                      : 'Bu ilçe için randevular direkt olarak belediyenin kendi web sayfası üzerinden veya çağrı merkezi aracılığıyla alınmaktadır.'}
                  </p>
                </div>

                <a 
                  href={selectedDistrict.appointmentUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-medium rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900/20"
                >
                  <span>Randevu Sayfasına Git</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};
