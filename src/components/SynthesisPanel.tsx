import React from 'react';
import { motion } from 'framer-motion';
import { synthesisPreview } from '../data/mockData';

const SynthesisPanel: React.FC = () => {
  return (
    <motion.div
      id="syntheses"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-[#87CEFA] via-[#66BB6A] to-[#FFD700] rounded-3xl blur-lg opacity-30" />
      <div className="relative bg-white/90 backdrop-blur-md rounded-2xl p-5 sm:p-8 border border-white/60 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="relative flex flex-col lg:flex-row gap-6 lg:gap-10">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-[#66BB6A]"
              />
              <span className="text-xs font-semibold text-[#66BB6A] uppercase tracking-wider">
                IA active
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-[#1a365d] mb-4">
              {synthesisPreview.title}
            </h3>

            <h4 className="text-sm font-semibold text-[#333] mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Objectifs d apprentissage
            </h4>
            <ul className="space-y-2 mb-6">
              {synthesisPreview.objectives.map((obj, i) => (
                <motion.li
                  key={obj}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-2 text-sm text-[#333]"
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#66BB6A]/20 text-[#66BB6A] text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  {obj}
                </motion.li>
              ))}
            </ul>

            <p className="text-sm text-[#666] leading-relaxed">{synthesisPreview.description}</p>
          </div>

          <div className="lg:w-56 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8f4fc" strokeWidth="8" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#confidenceGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${synthesisPreview.confidence * 2.64} 264`}
                  initial={{ strokeDasharray: '0 264' }}
                  whileInView={{ strokeDasharray: `${synthesisPreview.confidence * 2.64} 264` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="confidenceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#87CEFA" />
                    <stop offset="100%" stopColor="#66BB6A" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="text-3xl sm:text-4xl font-bold text-[#1a365d]"
                >
                  {synthesisPreview.confidence}%
                </motion.span>
                <span className="text-xs text-[#666]">Confiance IA</span>
              </div>
            </div>

            <div className="flex gap-2 mt-6 w-full">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#66BB6A] rounded-xl shadow-md"
              >
                Valider
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#1a365d] bg-[#87CEFA]/20 rounded-xl"
              >
                Modifier
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SynthesisPanel;
