import React from 'react';
import { motion } from 'framer-motion';
import { monthlyData } from '../data/mockData';

const maxVal = Math.max(...monthlyData.flatMap((d) => [d.documents, d.videos]));

const AnalysisChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/60 shadow-lg h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#1a365d]">Analyses mensuelles</h3>
          <p className="text-xs sm:text-sm text-[#666]">Documents et videos traites</p>
        </div>
        <div className="flex gap-4 text-xs sm:text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#87CEFA]" />
            Documents
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#66BB6A]" />
            Videos
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-1 sm:gap-3 h-40 sm:h-52">
        {monthlyData.map((item, i) => (
          <div key={item.month} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-32 sm:h-44">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${(item.documents / maxVal) * 100}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
                className="w-2 sm:w-4 rounded-t-md bg-gradient-to-t from-[#87CEFA] to-[#b3e0fc] min-h-[4px]"
              />
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${(item.videos / maxVal) * 100}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.05, duration: 0.6, ease: 'easeOut' }}
                className="w-2 sm:w-4 rounded-t-md bg-gradient-to-t from-[#66BB6A] to-[#a5d6a7] min-h-[4px]"
              />
            </div>
            <span className="text-[10px] sm:text-xs text-[#666] font-medium">{item.month}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AnalysisChart;
