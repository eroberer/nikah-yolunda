import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => {
  return (
    <header className="pt-12 pb-8 px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center border border-gray-100/60 ring-1 ring-black/5">
          <Heart className="w-8 h-8 text-accent" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            Nikah Yolunda
          </h1>
          <p className="mt-2 text-gray-500 max-w-sm mx-auto font-medium">
            180 günlük geçerlilik süresini hesaplayın, belediye randevunuzu hızlıca planlayın.
          </p>
        </div>
      </motion.div>
    </header>
  );
};
