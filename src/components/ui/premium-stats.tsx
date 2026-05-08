"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface Stat {
  number: string;
  label: string;
  description: string;
}

interface PremiumStatsProps {
  stats: Stat[];
  title?: string;
  subtitle?: string;
}

export function PremiumStats({ stats, title, subtitle }: PremiumStatsProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-white dark:from-black dark:to-black">
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {title && (
                             <h2 className="text-4xl md:text-5xl font-bold mb-6 text-red-800 dark:text-red-600 tracking-tight">
                 {title}
               </h2>
            )}
            {subtitle && (
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
                             <motion.div
                 className="relative mb-8"
                 whileHover={{ scale: 1.05 }}
                 transition={{ duration: 0.3 }}
               >
                 <div className="relative bg-white dark:bg-black w-28 h-28 mx-auto rounded-full border-2 border-gray-200 dark:border-gray-800 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                   <span className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
                     {stat.number}
                   </span>
                 </div>
               </motion.div>
              
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight">
                {stat.label}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
