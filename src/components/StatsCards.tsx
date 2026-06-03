import React from 'react';
import { motion } from 'framer-motion';
import { stats, StatCard } from '../data/mockData';

const icons: Record<StatCard['icon'], React.ReactNode> = {
  documents: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  ),
  videos: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  ),
  synthesis: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  ),
  validated: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
};

const gradients = [
  'from-[#87CEFA] to-[#5eb8f0]',
  'from-[#66BB6A] to-[#4caf50]',
  'from-[#FFD700] to-[#ffc107]',
  'from-[#5C6BC0] to-[#7986cb]',
];

const StatsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-opacity duration-500 from-[#87CEFA]/30 to-[#66BB6A]/30" />
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/60 shadow-lg shadow-[#87CEFA]/5 hover:shadow-xl hover:shadow-[#87CEFA]/15 transition-all duration-300">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center mb-3 sm:mb-4 shadow-md`}>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {icons[stat.icon]}
              </svg>
            </div>
            <p className="text-[10px] sm:text-xs text-[#666] font-medium uppercase tracking-wide mb-1">
              {stat.label}
            </p>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1a365d]">{stat.value}</p>
            <p className={`text-xs sm:text-sm font-semibold mt-1 ${stat.trend === 'up' ? 'text-[#66BB6A]' : 'text-red-500'}`}>
              {stat.change}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
