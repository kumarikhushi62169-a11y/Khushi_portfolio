import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { GraduationCap, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dr. Bhim Rao Ambedkar University',
    period: 'Expected Graduation: 2027',
    score: null
  },
  {
    degree: 'Intermediate (12th Grade)',
    institution: 'Board of Intermediate Education',
    period: 'Completed',
    score: '75.64%'
  },
  {
    degree: 'High School (10th Grade)',
    institution: 'Board of High School',
    period: 'Completed',
    score: '74.69%'
  }
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-transparent" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="space-y-5 sm:space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-5 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary dark:bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1 leading-snug">
                    {item.degree}
                  </h3>
                  <h4 className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium mb-2">
                    {item.institution}
                  </h4>
                  <div className="flex items-center text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                    <Calendar size={15} className="mr-2 shrink-0" />
                    {item.period}
                  </div>
                </div>
              </div>
              
              {item.score && (
                <div className="pl-[3.375rem] sm:pl-16 md:pl-0 md:text-right shrink-0">
                  <div className="inline-flex flex-col items-center justify-center px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Score</span>
                    <span className="text-xl sm:text-2xl font-bold text-primary dark:text-accent">{item.score}</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
