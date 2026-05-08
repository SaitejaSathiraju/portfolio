"use client";

import { motion } from "framer-motion";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

interface PremiumSectionProps {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  ctaText: string;
  onCtaClick?: () => void;
  image?: string;
  reverse?: boolean;
}

export function PremiumSection({
  title,
  subtitle,
  description,
  features,
  ctaText,
  onCtaClick,
  image,
  reverse = false
}: PremiumSectionProps) {
  return (
    <section className="py-24 px-6 overflow-hidden bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-black/50 dark:to-black/50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className={`grid lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:grid-flow-col-dense' : ''}`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Content */}
          <motion.div 
            className={`space-y-8 ${reverse ? 'lg:col-start-2' : ''}`}
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <motion.div 
                className="inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <span className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-semibold rounded-full tracking-wide">
                  {subtitle}
                </span>
              </motion.div>
              
                             <h2 className="text-4xl lg:text-5xl font-bold text-red-800 dark:text-red-600 leading-tight tracking-tight">
                 {title}
               </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                {description}
              </p>
            </div>

            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={feature}
                  className="flex items-center space-x-4 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700 dark:text-gray-200 font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              viewport={{ once: true }}
            >
              <ShimmerButton 
                onClick={onCtaClick}
                className="px-3 py-1.5 text-xs font-semibold bg-black dark:bg-black text-white dark:text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-gray-800 dark:hover:bg-gray-800"
              >
                {ctaText}
              </ShimmerButton>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div 
            className={`${reverse ? 'lg:col-start-1' : ''}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
          >
                         {image ? (
               <div className="relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-3xl blur-3xl animate-float"></div>
                 <div className="relative bg-gradient-to-br from-gray-50 to-white dark:from-black dark:to-black p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl hover:shadow-3xl transition-all duration-500">
                   <img 
                     src={image} 
                     alt={title}
                     className="w-full h-auto rounded-2xl"
                   />
                 </div>
               </div>
             ) : (
               <div className="relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-3xl blur-3xl animate-float"></div>
                 <div className="relative bg-gradient-to-br from-gray-50 to-white dark:from-black dark:to-black p-12 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl hover:shadow-3xl transition-all duration-500">
                   <div className="w-full h-64 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center animate-glow">
                     <svg className="w-24 h-24 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                     </svg>
                   </div>
                 </div>
               </div>
             )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
