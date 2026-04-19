'use client';
import { motion } from 'framer-motion';
import { Search, Store, FileText, TrendingUp } from 'lucide-react';

export default function BentoGrid() {
  const premiumEasing = [0.16, 1, 0.3, 1];

  const programs = [
    {
      week: 'Week 1',
      title: 'Winning Product Research',
      icon: <Search className="w-8 h-8 text-white" />,
    },
    {
      week: 'Week 2',
      title: 'Premium Store Creation & Branding',
      icon: <Store className="w-8 h-8 text-white" />,
    },
    {
      week: 'Week 3',
      title: 'Content & Listing Creation',
      icon: <FileText className="w-8 h-8 text-white" />,
    },
    {
      week: 'Week 4',
      title: 'Advertising & Campaign Management',
      icon: <TrendingUp className="w-8 h-8 text-white" />,
    },
  ];

  return (
    <section className="py-32 max-w-7xl mx-auto px-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: premiumEasing }}
        viewport={{ once: true, margin: '-100px' }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          30 DAYS BUSINESS BOOSTER PROGRAM
        </h2>
        <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full opacity-50"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {programs.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.15, ease: premiumEasing }}
            viewport={{ once: true, margin: '-50px' }}
            className="bg-slate-900/40 backdrop-blur-sm rounded-3xl p-8 flex flex-col items-center text-center border border-slate-800 hover:border-slate-600 hover:bg-slate-800/50 transition-all duration-500 group"
          >
            <div className="p-4 bg-blue-600/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              {item.icon}
            </div>
            <h4 className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-3">
              {item.week}
            </h4>
            <h3 className="text-xl font-bold text-white leading-snug">
              {item.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}