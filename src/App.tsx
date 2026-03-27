import { useState } from 'react';
import { Header } from './components/Header';
import { HealthReportCalculator } from './components/HealthReportCalculator';
import { DistrictGuide } from './components/DistrictGuide';
import { RequiredDocs } from './components/RequiredDocs';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleSecretClick = () => {
    if (showEasterEgg) return;
    const newCount = clickCount + 1;
    if (newCount >= 3) {
      setShowEasterEgg(true);
      setClickCount(0);
      setTimeout(() => {
        setShowEasterEgg(false);
      }, 1500); // 1.5 seconds gives enough time to read before fading out
    } else {
      setClickCount(newCount);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fafafa] overflow-hidden selection:bg-accent selection:text-white flex flex-col items-center">
      {/* Background Ornaments */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[100px] opacity-70 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/5 rounded-full blur-[80px] opacity-50 pointer-events-none" />
      <div className="absolute top-96 -right-32 w-96 h-96 bg-purple-500/5 rounded-full blur-[80px] opacity-50 pointer-events-none" />

      <main className="relative max-w-4xl mx-auto px-4 sm:px-6 w-full z-10 flex-1 flex flex-col">
        <Header />
        <HealthReportCalculator />
        <DistrictGuide />
        <RequiredDocs />
        
        <footer className="text-center pb-12 pt-4 space-y-3 mt-auto">
          <p className="text-xs font-medium text-gray-400 leading-relaxed">
            Resmi bir kurum değildir. Sadece bilgilendirme amaçlıdır. <br />
            En geçerli evrak listesi ve güncel bilgiler için lütfen doğrudan ilgili belediyelerden bilgi almalısınız.
          </p>
          <div>
            <p 
              onClick={handleSecretClick}
              className="text-xs font-semibold text-gray-400/80 tracking-widest cursor-pointer select-none hover:text-gray-400 transition-colors inline-flex px-4 py-2"
            >
              S ❤️ F
            </p>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {showEasterEgg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/40 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white px-8 py-6 rounded-[2rem] shadow-2xl border border-pink-100 flex items-center gap-3"
            >
              <span className="text-2xl font-bold text-gray-800 tracking-tight">Semanur</span>
              <span className="text-2xl animate-pulse">❤️</span>
              <span className="text-2xl font-bold text-gray-800 tracking-tight">Fatih</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
