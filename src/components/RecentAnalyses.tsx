import React from 'react';
import { motion } from 'framer-motion';
import { recentAnalyses } from '../data/mockData';

const statusConfig = {
  termine: { label: 'Termine', bg: 'bg-[#66BB6A]/15', text: 'text-[#66BB6A]' },
  en_cours: { label: 'En cours', bg: 'bg-[#FFD700]/20', text: 'text-[#b8860b]' },
  en_attente: { label: 'En attente', bg: 'bg-[#87CEFA]/20', text: 'text-[#5eb8f0]' },
};

const typeColors: Record<string, string> = {
  PDF: 'bg-[#87CEFA]',
  PPT: 'bg-[#66BB6A]',
  Word: 'bg-[#FFD700]',
  Video: 'bg-[#5C6BC0]',
};

const RecentAnalyses: React.FC = () => {
  return (
    <motion.div
      id="analyses"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#1a365d]">Analyses recentes</h3>
          <p className="text-sm text-[#666]">Contenus traites par l IA pedagogique</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="text-sm font-semibold text-[#66BB6A] hover:text-[#4caf50] transition-colors self-start sm:self-auto"
        >
          Voir tout
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {recentAnalyses.map((item, i) => {
          const status = statusConfig[item.status];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-[#87CEFA]/15 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="relative h-36 sm:h-auto sm:w-32 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold text-white rounded-md ${typeColors[item.type]}`}>
                    {item.type}
                  </span>
                </div>
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm sm:text-base text-[#1a365d] line-clamp-2 group-hover:text-[#66BB6A] transition-colors">
                      {item.title}
                    </h4>
                    <span className={`flex-shrink-0 px-2 py-0.5 text-[10px] font-semibold rounded-full ${status.bg} ${status.text}`}>
                      {status.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#666] mb-3">{item.date}</p>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-[#666]">{item.objectives} objectifs detectes</span>
                    <span className="font-semibold text-[#1a365d]">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentAnalyses;
