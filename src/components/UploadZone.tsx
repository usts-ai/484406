import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const formats = ['PDF', 'PPT', 'Word', 'MP4', 'MOV'];

const UploadZone: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [activeFormat, setActiveFormat] = useState<string | null>(null);

  return (
    <motion.div
      id="contenus"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{
          boxShadow: hovered
            ? '0 25px 50px rgba(135,206,250,0.25)'
            : '0 10px 30px rgba(135,206,250,0.1)',
        }}
        className="relative bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-dashed border-[#87CEFA]/50 p-6 sm:p-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#87CEFA]/5 via-transparent to-[#66BB6A]/5 pointer-events-none" />

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none"
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-[#FFD700]/60"
                  initial={{ x: '50%', y: '50%', scale: 0 }}
                  animate={{
                    x: `${20 + Math.random() * 60}%`,
                    y: `${20 + Math.random() * 60}%`,
                    scale: [0, 1, 0],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative text-center">
          <motion.div
            animate={{ y: hovered ? -8 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] flex items-center justify-center shadow-lg"
          >
            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </motion.div>

          <h3 className="text-lg sm:text-xl font-bold text-[#1a365d] mb-2">
            Deposer vos contenus pedagogiques
          </h3>
          <p className="text-sm text-[#666] mb-6 max-w-md mx-auto">
            Glissez-deposez vos documents ou videos. L IA extraira automatiquement les objectifs et descriptions.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {formats.map((fmt) => (
              <motion.button
                key={fmt}
                type="button"
                onMouseEnter={() => setActiveFormat(fmt)}
                onMouseLeave={() => setActiveFormat(null)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                  activeFormat === fmt
                    ? 'bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] text-white shadow-md'
                    : 'bg-[#87CEFA]/15 text-[#1a365d]'
                }`}
              >
                {fmt}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(102,187,106,0.35)' }}
            whileTap={{ scale: 0.95 }}
            className="px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] rounded-xl shadow-lg"
          >
            Selectionner des fichiers
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default UploadZone;
