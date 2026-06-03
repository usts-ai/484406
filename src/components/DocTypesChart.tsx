import React from 'react';
import { motion } from 'framer-motion';
import { docTypes } from '../data/mockData';

const total = docTypes.reduce((s, d) => s + d.count, 0);

const DocTypesChart: React.FC = () => {
  let cumulative = 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/60 shadow-lg h-full"
    >
      <h3 className="text-base sm:text-lg font-bold text-[#1a365d] mb-1">Repartition par format</h3>
      <p className="text-xs sm:text-sm text-[#666] mb-6">{total} contenus analyses</p>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex-shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {docTypes.map((doc, i) => {
              const pct = (doc.count / total) * 100;
              const offset = cumulative;
              cumulative += pct;
              return (
                <motion.circle
                  key={doc.type}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={doc.color}
                  strokeWidth="12"
                  strokeDasharray={`${pct * 2.51} 251`}
                  strokeDashoffset={-offset * 2.51}
                  initial={{ strokeDasharray: '0 251' }}
                  whileInView={{ strokeDasharray: `${pct * 2.51} 251` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#1a365d]">{total}</p>
              <p className="text-[10px] sm:text-xs text-[#666]">Total</p>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full space-y-3">
          {docTypes.map((doc, i) => (
            <motion.div
              key={doc.type}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-[#333] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: doc.color }} />
                  {doc.type}
                </span>
                <span className="text-[#666]">{doc.count}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(doc.count / total) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.6 }}
                  className="h-full rounded-full group-hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: doc.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DocTypesChart;
