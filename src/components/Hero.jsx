'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  const premiumEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="relative min-h-screen bg-[#111111] flex items-center pt-32 pb-24 px-6">
      <div className="max-w-[90vw] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: premiumEasing }}
          className="flex flex-col space-y-12"
        >
          {/* Brutalist Massive Typography */}
          <h1 className="text-[9vw] md:text-[7vw] font-black tracking-tighter text-[#e5e5e5] leading-[0.85] uppercase">
            Start Your <br />
            Online Earning <br />
            In <span className="text-white opacity-50">30 Days.</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <p className="text-xl md:text-3xl text-[#e5e5e5]/70 max-w-3xl leading-tight font-medium uppercase tracking-tight">
                The E-Commerce Ninja team is helping people create additional sources of income beyond their full-time jobs.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              {/* Premium Button */}
              <button className="bg-[#e5e5e5] text-[#111111] text-sm md:text-base font-bold py-5 px-10 rounded-full hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] uppercase tracking-widest">
                Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}