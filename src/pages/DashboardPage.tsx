import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import StatsCards from '../components/StatsCards';
import AnalysisChart from '../components/AnalysisChart';
import DocTypesChart from '../components/DocTypesChart';
import UploadZone from '../components/UploadZone';
import RecentAnalyses from '../components/RecentAnalyses';
import SynthesisPanel from '../components/SynthesisPanel';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f0f9ff] to-[#f5fff5] overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />

        <section className="relative py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-8 sm:mb-10"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#1a365d] mb-2">Vue d ensemble</h2>
              <p className="text-sm text-[#666]">Indicateurs de performance de la plateforme IA</p>
            </motion.div>
            <StatsCards />
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-white/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
              <AnalysisChart />
              <DocTypesChart />
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            <UploadZone />
            <SynthesisPanel />
            <RecentAnalyses />
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-gradient-to-r from-[#87CEFA]/10 to-[#66BB6A]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#1a365d] mb-3">
                Integration Symfony
              </h2>
              <p className="text-sm sm:text-base text-[#666] max-w-2xl mx-auto mb-8">
                Synchronisation automatique des syntheses vers votre back office. APIs RESTful pour une gestion fluide des contenus pedagogiques.
              </p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                {['API REST', 'MySQL', 'PostgreSQL', 'OpenAI', 'PDF.js'].map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="px-4 py-2 text-sm font-semibold text-[#1a365d] bg-white/80 rounded-xl border border-[#87CEFA]/30 shadow-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
