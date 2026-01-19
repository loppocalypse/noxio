"use client";

import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HyperText } from '@/components/ui/hyper-text';

interface Protocol {
  name: string;
  val: string;
  desc: string;
}

const protocols: Protocol[] = [
  { name: "Node Engineering", val: "Bespoke-JS", desc: "Developing custom runtime environments and private nodes for non-standard API logic." },
  { name: "Neural Integration", val: "LLM-Orch", desc: "Injecting cognitive decision-making layers using Claude 3.5 and GPT-4o into workflows." },
  { name: "Data Sovereignty", val: "Secure-V3", desc: "Privacy-first deployments on dedicated bare-metal or private cloud." },
  { name: "Legacy Bridge", val: "Sync-Layer", desc: "Real-time synchronization between on-premise legacy databases and cloud ecosystems." },
  { name: "Execution Precision", val: "0.1ms", desc: "Refactoring manual processes into fault-tolerant, high-performance digital workflows." },
  { name: "Scalability Matrix", val: "Elastic", desc: "Infrastructure that horizontally scales alongside your transaction volume automatically." }
];

export default function ProfessionalContent() {
  const philosophyRef = useRef<HTMLElement>(null);
  const isPhilosophyInView = useInView(philosophyRef, { once: true, margin: "-10%" });
  
  // Mobilde hangi protokolün açık olduğunu tutan state
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="bg-nox-black text-nox-white overflow-hidden">
      
      {/* PHILOSOPHY SECTION */}
      <section ref={philosophyRef} className="py-24 md:py-60 px-6 md:px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isPhilosophyInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-5xl md:text-8xl font-extralight tracking-tighter leading-[0.95] italic uppercase">
              The <br /> 
              <motion.span 
                animate={isPhilosophyInView ? { color: ["#ffffff33", "#ffffff"] } : {}}
                transition={{ delay: 0.5, duration: 2 }}
                className="text-white/20"
              >
                Architecture
              </motion.span> <br /> 
              of Silence
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              animate={isPhilosophyInView ? { width: "5rem" } : {}}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-8 md:mt-12 h-[1px] bg-gradient-to-r from-white/40 to-transparent" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isPhilosophyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="flex flex-col gap-8 md:gap-10"
          >
            <p className="text-xl md:text-3xl font-light text-white/80 leading-snug tracking-tight">
              Automation is not just about tools. It is the <span className="text-white font-normal">elimination of friction</span>. 
              We architect the invisible engines for high-growth enterprises.
            </p>
            
            <div className="space-y-4 md:space-y-6 text-sm md:text-base text-white/40 leading-relaxed font-light max-w-lg italic">
              <p>
                We believe the most sophisticated systems operate unnoticed. By merging n8n with custom-coded logic, we create digital ecosystems that don&apos;t just process data—they understand it.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECHNICAL PROTOCOLS SECTION */}
      <section className="py-20 md:py-40 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 md:mb-20 space-y-4">
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.3 }}
              className="text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-white font-bold"
            >
              System Protocols
            </motion.h3>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          <div className="space-y-px bg-white/5 border border-white/5">
            {protocols.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)} // Mobilde tıklandığında aç/kapat
                onMouseEnter={() => setActiveIndex(i)} // Desktopta hover desteği
                onMouseLeave={() => setActiveIndex(null)}
                className={`group flex flex-col py-8 md:py-12 transition-all duration-700 px-5 md:px-8 cursor-pointer border-b border-white/5 
                  ${activeIndex === i ? 'bg-white text-black' : 'bg-[#020202] text-white'}`}
              >
                <div className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4 md:gap-12">
                    <span className={`text-[8px] md:text-[10px] font-mono transition-opacity ${activeIndex === i ? 'opacity-100' : 'opacity-20'}`}>
                      /0{i + 1}
                    </span>
                    {/* HyperText'i buraya geri koyduk */}
                    <div className="text-xl md:text-3xl font-light uppercase tracking-tighter">
                      <HyperText>{item.name}</HyperText>
                    </div>
                  </div>
                  <span className={`hidden sm:inline-block text-[9px] font-bold uppercase tracking-[0.4em] italic transition-opacity ${activeIndex === i ? 'opacity-100' : 'opacity-30'}`}>
                    [{item.val}]
                  </span>
                </div>
                
                {/* AnimatePresence ile yumuşak açılış */}
                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 0.6 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 md:mt-6 text-[11px] md:text-sm uppercase tracking-widest leading-relaxed max-w-2xl md:ml-[110px]">
                        {item.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}