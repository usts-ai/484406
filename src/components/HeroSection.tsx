import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Analyse', 'Synthese', 'Pedagogie'];

  return (
    <section ref={ref} id="dashboard" className="relative min-h-[85vh] sm:min-h-screen flex items-center pt-20 sm:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#87CEFA]/20 via-white to-[#66BB6A]/15" />
      <div className="absolute top-20 right-0 w-72 h-72 sm:w-[500px] sm:h-[500px] bg-[#FFD700]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#87CEFA]/30 rounded-full blur-3xl" />

      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=800&fit=crop"
          alt=""
          className="absolute right-0 top-1/4 w-1/2 max-w-lg opacity-10 object-cover rounded-3xl hidden lg:block"
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#66BB6A]/15 border border-[#66BB6A]/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#66BB6A] animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-[#66BB6A]">
                Plateforme e-learning IA
              </span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#1a365d] leading-tight mb-6">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="block"
              >
                Intelligence artificielle
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="block bg-gradient-to-r from-[#66BB6A] via-[#87CEFA] to-[#FFD700] bg-clip-text text-transparent"
              >
                pour vos contenus
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base lg:text-lg text-[#666] mb-8 max-w-xl leading-relaxed"
            >
              Extrayez automatiquement objectifs d apprentissage et descriptions depuis PDF, PPT, Word et videos. Integration native avec votre back office Symfony.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 sm:gap-4 mb-10"
            >
              <motion.a
                href="#contenus"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(102,187,106,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-7 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] rounded-xl shadow-lg"
              >
                Lancer une analyse
              </motion.a>
              <motion.a
                href="#analyses"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-7 py-3 text-sm sm:text-base font-semibold text-[#1a365d] bg-white/80 border border-[#87CEFA]/40 rounded-xl backdrop-blur-sm"
              >
                Voir les resultats
              </motion.a>
            </motion.div>

            <div className="flex gap-6 sm:gap-10">
              {words.map((word, i) => (
                <motion.div
                  key={word}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.15 }}
                  className="text-center"
                >
                  <motion.p
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                    className="text-xl sm:text-2xl font-bold text-[#1a365d]"
                  >
                    {word}
                  </motion.p>
                  <div className="w-8 h-1 mx-auto mt-1 rounded-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A]" />
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden sm:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#87CEFA]/20">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                alt="E-learning"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/60 via-transparent to-transparent" />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#66BB6A] to-[#87CEFA] flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#666]">Analyse en cours</p>
                    <p className="text-sm font-bold text-[#1a365d]">8 objectifs extraits</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-lg font-bold text-[#66BB6A]">94%</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
              className="absolute -top-4 -right-4 w-20 h-20 border-2 border-dashed border-[#FFD700]/50 rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
