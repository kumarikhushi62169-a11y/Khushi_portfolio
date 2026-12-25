import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Briefcase, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Web Developer',
    company: 'Affobe',
    period: 'Present',
    description: 'Working on live production web projects, developing scalable full-stack solutions, and delivering reliable user experiences.',
    highlights: [
      'Developing and optimizing live production applications using React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB',
      'Building scalable RESTful APIs and responsive interfaces tailored to real-world business requirements',
      'Collaborating with the engineering team to ship clean, maintainable, production-ready code'
    ]
  },
  {
    role: 'Full Stack Web Development Intern',
    company: 'Technoster Technology Institute',
    period: 'Completed',
    description: 'Completed hands-on full-stack internship focused on core web development and real-world project practices.',
    highlights: [
      'Built full-stack web modules with React.js, Node.js, and RESTful APIs',
      'Gained practical experience in database integration, debugging, and clean coding standards'
    ]
  }
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Experience</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-primary/30 ml-5 md:ml-0 md:border-none space-y-8 sm:space-y-12">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2"></div>
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[-21px] md:left-1/2 top-4 md:top-auto md:-translate-x-1/2 w-10 h-10 md:w-14 md:h-14 bg-white dark:bg-slate-900 border-[3px] md:border-4 border-primary/30 rounded-full flex items-center justify-center z-10 shadow-lg">
                <Briefcase size={16} className="text-primary md:w-5 md:h-5" />
              </div>

              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'pl-7 md:pl-12 lg:pl-16' : 'pl-7 md:pl-0 md:pr-12 lg:pr-16'}`}>
                <div className="glass-card p-5 sm:p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 relative group">
                  {/* Small arrow pointing to timeline dot (desktop) */}
                  <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-slate-800 rotate-45 ${index % 2 === 0 ? '-left-2 border-l border-b border-white/20 dark:border-slate-700/50' : '-right-2 border-r border-t border-white/20 dark:border-slate-700/50'}`}></div>
                  
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
                    {exp.period}
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {exp.role}
                  </h3>
                  <h4 className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 mb-3 sm:mb-4">
                    {exp.company}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="space-y-2 text-sm sm:text-base">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start text-slate-600 dark:text-slate-400">
                        <ChevronRight size={17} className="text-primary shrink-0 mt-0.5 mr-2" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
