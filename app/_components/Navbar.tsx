"use client"

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { Cpu } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Akıcı değer değişimleri için Spring fiziği
  const smoothWidth = useSpring(useTransform(scrollY, [0, 100], [100, 92]), { stiffness: 100, damping: 20 });
  
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => setIsScrolled(latest > 50));
    return () => unsubscribe();
  }, [scrollY]);

  const links = [
    { name: 'Collective', id: '01' },
    { name: 'Archive', id: '02' },
    { name: 'Nodes', id: '03' }
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] px-4 py-8 flex justify-center pointer-events-none">
      <motion.div 
        layout
        style={{ width: isScrolled ? `${smoothWidth.get()}%` : "100%" }}
        animate={{ 
          maxWidth: isScrolled ? (isOpen ? "350px" : "550px") : "1200px",
          height: isOpen ? "450px" : "60px",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 25 }}
        className="relative bg-black/40 backdrop-blur-[40px] border border-white/[0.05] rounded-[28px] overflow-hidden pointer-events-auto shadow-[0_40px_100px_rgba(0,0,0,0.4)]"
      >
        {/* ÜST ETKİLEŞİM KATMANI */}
        <div className="h-[60px] px-8 flex items-center justify-between relative z-20">
          
          {/* LOGO: Mimari Minimalizm */}
          <motion.div layout="position" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="absolute w-6 h-6 border-[0.5px] border-white/20 rounded-full group-hover:scale-150 group-hover:opacity-0 transition-all duration-1000" />
              <Cpu size={12} strokeWidth={1} className="text-white group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="overflow-hidden h-4">
               <motion.div
                 animate={{ y: isScrolled ? -20 : 0 }}
                 className="flex flex-col transition-all duration-700 ease-in-out"
               >
                 <span className="text-[10px] font-light tracking-[0.5em] uppercase text-white h-5">Noxio</span>
                 <span className="text-[10px] font-light tracking-[0.5em] uppercase text-white/40 h-5">space</span>
               </motion.div>
            </div>
          </motion.div>

          {/* MERKEZ LİNKLER: Ultra-Sade */}
          {!isScrolled && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden lg:flex items-center gap-12"
            >
              {links.map((link) => (
                <a key={link.name} className="relative text-[9px] font-light tracking-[0.3em] uppercase text-white/30 hover:text-white transition-all duration-700 group">
                  {link.name}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-700" />
                </a>
              ))}
            </motion.div>
          )}

            {/* SAĞ PANEL */}
            <motion.div layout="position" className="flex items-center gap-6">
            <button className="hidden sm:block text-[8px] font-light tracking-[0.4em] uppercase text-white/20 hover:text-white transition-colors">
                Automations
            </button>
            
            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

            {/* MOBİL BURGER: md:hidden eklendi, böylece PC'de görünmez */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden group flex flex-col gap-1.5 items-end justify-center w-6 h-6 pointer-events-auto"
            >
                <motion.div animate={{ width: isOpen ? 24 : 18, rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0 }} className="h-[0.5px] bg-white" />
                <motion.div animate={{ width: isOpen ? 24 : 12, rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0 }} className="h-[0.5px] bg-white" />
            </button>
            </motion.div>
        </div>

        {/* GENİŞLETİLMİŞ MOBİL MENÜ: "The Gallery View" */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pt-24 px-10 flex flex-col gap-12 z-10"
            >
              <div className="flex flex-col gap-8">
                {links.map((link, i) => (
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1, ease: "circOut" }}
                    key={link.name}
                    className="group flex items-baseline gap-4 cursor-pointer"
                  >
                    <span className="text-[10px] font-light text-white/20 font-mono italic">{link.id}</span>
                    <span className="text-4xl font-extralight tracking-tighter text-white/40 group-hover:text-white group-hover:pl-4 transition-all duration-1000 uppercase">
                      {link.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-auto pb-12"
              >
                <div className="p-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent">
                  <div className="bg-black/20 backdrop-blur-md py-4 px-6 flex justify-between items-center rounded-sm">
                    <span className="text-[7px] tracking-[0.5em] uppercase text-white/40">Encryption Active</span>
                    <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dekoratif Işık Sızıntısı */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none" />
      </motion.div>
    </nav>
  );
};

export default Navbar;