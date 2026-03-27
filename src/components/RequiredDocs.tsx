import React from 'react';
import { FileText, Camera, HeartPulse, CreditCard, FolderOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultDocuments = [
  {
    id: 1,
    title: "Nüfus Cüzdanı Aslı ve Fotokopisi",
    description: "Son 10 yıl içerisinde değiştirilmiş, yıpranmamış kimlikler. (Sürücü belgesi kabul edilmez).",
    icon: <CreditCard className="w-5 h-5 text-purple-500" />
  },
  {
    id: 2,
    title: "Vesikalık Fotoğraf (4 veya 6 adet)",
    description: "Son 6 ay içinde çekilmiş, renkli ve biyometrik veya vesikalık standartlarında fotoğraf.",
    icon: <Camera className="w-5 h-5 text-pink-500" />
  },
  {
    id: 3,
    title: "Evlenme Sağlık Raporu",
    description: "Aile Hekimliği veya Devlet Hastanelerinden onaylı fotoğraflı rapor (180 gün geçerli).",
    icon: <HeartPulse className="w-5 h-5 text-red-500" />
  },
  {
    id: 4,
    title: "Evlenme Cüzdanı Ücreti",
    description: "Belediyelerin veznesine veya anlaşmalı bankalara ödenen evlenme cüzdanı makbuzu.",
    icon: <FileText className="w-5 h-5 text-emerald-500" />
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export const RequiredDocs: React.FC = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-900/5 mt-8 mb-16"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-500/10 p-2.5 rounded-xl">
          <FolderOpen className="w-5 h-5 text-purple-500" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Gerekli Belgeler</h2>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid sm:grid-cols-2 gap-4 lg:gap-6"
      >
        {defaultDocuments.map((doc) => (
          <motion.div 
            key={doc.id}
            variants={itemVariants}
            className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
          >
            <div className="flex-shrink-0 mt-1 w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 group-hover:bg-white transition-colors">
              {doc.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800">{doc.title}</h3>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                {doc.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};
