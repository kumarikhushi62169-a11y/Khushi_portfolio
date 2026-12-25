import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import {
  Layout,
  Server,
  Smartphone,
  Database,
  Code,
  Zap,
  Layers,
  Palette,
  FileSpreadsheet,
  ArrowRight,
  X,
  Eye,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  GRAPHIC_DESIGN_SERVICES,
  GRAPHIC_DESIGN_FILTER_TABS,
  GRAPHIC_DESIGN_SAMPLES,
  DATA_ENTRY_SERVICES,
  DATA_ENTRY_SAMPLES,
  type GraphicDesignSample,
} from '../data/newServicesData';
import SpreadsheetPreview from './SpreadsheetPreview';

type ServiceCategory =
  | 'All Services'
  | 'Full stack project'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Graphic Design'
  | 'Data Entry';

interface DevService {
  title: string;
  description: string;
  icon: React.ElementType;
  category: 'Full stack project' | 'Frontend Development' | 'Backend Development';
}

const existingDevServices: DevService[] = [
  {
    title: 'Full Stack Development',
    description: 'End-to-end web applications combining robust backend architectures with dynamic, intuitive frontends and database management.',
    icon: Layers,
    category: 'Full stack project',
  },
  {
    title: 'Flutter & Mobile Development',
    description: 'Cross-platform mobile applications for Android & iOS with smooth animations, native performance, and responsive UI.',
    icon: Smartphone,
    category: 'Full stack project',
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and performant user interfaces using modern React, Tailwind CSS, and animations.',
    icon: Layout,
    category: 'Frontend Development',
  },
  {
    title: 'Backend Development',
    description: 'Creating robust, scalable server-side architectures, RESTful APIs, and secure authentication systems with Node.js.',
    icon: Server,
    category: 'Backend Development',
  },
  {
    title: 'REST API & Database',
    description: 'Designing and implementing secure, high-performance RESTful APIs backed by SQL & MongoDB for seamless data flow.',
    icon: Database,
    category: 'Backend Development',
  },
  {
    title: 'Responsive Website Design',
    description: 'Ensuring your application looks and functions flawlessly across all screens, from handheld phones to wide desktops.',
    icon: Smartphone,
    category: 'Frontend Development',
  },
  {
    title: 'Portfolio Development',
    description: 'Crafting premium, modern personal and professional portfolios to showcase your work and skills effectively.',
    icon: Code,
    category: 'Frontend Development',
  },
  {
    title: 'Website Optimization',
    description: 'Improving core web vitals, speed, responsiveness, and SEO rankings to provide the best possible user experience.',
    icon: Zap,
    category: 'Frontend Development',
  },
];

const SERVICE_TABS: ServiceCategory[] = [
  'All Services',
  'Full stack project',
  'Frontend Development',
  'Backend Development',
  'Graphic Design',
  'Data Entry',
];

interface ServicesProps {
  onHireService?: (service: string) => void;
}

export default function Services({ onHireService }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState<ServiceCategory>('All Services');
  const [gdFilter, setGdFilter] = useState<(typeof GRAPHIC_DESIGN_FILTER_TABS)[number]>('All');
  const [previewSample, setPreviewSample] = useState<GraphicDesignSample | null>(null);

  const handleHire = (service: string) => {
    if (onHireService) {
      onHireService(service);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredDevServices = existingDevServices.filter(
    (item) => activeTab === 'All Services' || item.category === activeTab
  );

  const filteredGdSamples = GRAPHIC_DESIGN_SAMPLES.filter(
    (item) => gdFilter === 'All' || item.filterCategory === gdFilter
  );

  const showDevGrid =
    activeTab === 'All Services' ||
    activeTab === 'Full stack project' ||
    activeTab === 'Frontend Development' ||
    activeTab === 'Backend Development';

  const showGraphicDesign = activeTab === 'All Services' || activeTab === 'Graphic Design';
  const showDataEntry = activeTab === 'All Services' || activeTab === 'Data Entry';

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-transparent" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">What I Do</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p className="mt-5 sm:mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Full Stack, Frontend &amp; Backend Development alongside Graphic Design and Data Entry services built for modern businesses.
          </p>

          {/* Service Category Tabs */}
          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {SERVICE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-primary shadow-sm border border-slate-200 dark:border-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Existing Development Services Grid (Full stack project, Frontend Development, Backend Development) */}
        {showDevGrid && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredDevServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-card p-6 flex flex-col group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="flex items-start justify-between gap-2 mb-5">
                    <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                      <Icon size={26} />
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1.5">
                    {service.category}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Integrated Feature 1: Graphic Design Services */}
        {showGraphicDesign && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className={showDevGrid ? 'mt-14 pt-12 sm:mt-20 sm:pt-16 border-t border-slate-200/80 dark:border-slate-800' : 'mt-4'}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">
                  <Palette size={17} /> Graphic Design
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  Graphic Design Services
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                  Clean, brand-ready visual designs built in Canva and modern layout tools for social media, marketing campaigns, events, and business stationery.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleHire('Graphic Design')}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
              >
                Hire Me for Graphic Design <ArrowRight size={16} />
              </button>
            </div>

            {/* 9 Graphic Design Service Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
              {GRAPHIC_DESIGN_SERVICES.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-card p-6 flex flex-col group hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {item.tag}
                    </span>
                    <Palette size={16} className="text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-4">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleHire('Graphic Design')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors mt-auto w-fit cursor-pointer"
                  >
                    Hire Me <ArrowRight size={14} />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Graphic Design Sample Gallery */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    Graphic Design Sample Gallery
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Demo/Sample work previews shown for demonstration until replaced with final client projects.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {GRAPHIC_DESIGN_FILTER_TABS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setGdFilter(filter)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        gdFilter === filter
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-primary'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredGdSamples.map((sample) => (
                    <motion.div
                      layout
                      key={sample.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="glass-card overflow-hidden flex flex-col group"
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewSample(sample)}
                        className={`relative w-full overflow-hidden bg-slate-100 dark:bg-slate-800 text-left cursor-pointer ${
                          sample.filterCategory === 'Thumbnails'
                            ? 'aspect-video'
                            : sample.filterCategory === 'Logo Design'
                            ? 'aspect-square'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={sample.image}
                          alt={sample.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-lg">
                            <Eye size={14} /> Preview
                          </span>
                        </div>
                      </button>

                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                          <span className="text-primary font-semibold">{sample.filterCategory}</span>
                          <span>{sample.format}</span>
                        </div>
                        <h5 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                          {sample.title}
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-4">
                          {sample.description}
                        </p>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                          <button
                            type="button"
                            onClick={() => setPreviewSample(sample)}
                            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-primary inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Eye size={13} /> View Preview
                          </button>
                          <button
                            type="button"
                            onClick={() => handleHire('Graphic Design')}
                            className="text-xs font-semibold text-primary hover:text-secondary inline-flex items-center gap-1 cursor-pointer"
                          >
                            Hire Me <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Integrated Feature 2: Data Entry Services */}
        {showDataEntry && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mt-14 pt-12 sm:mt-20 sm:pt-16 border-t border-slate-200/80 dark:border-slate-800"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">
                  <FileSpreadsheet size={17} /> Data Entry
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  Data Entry &amp; Spreadsheet Services
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                  Structured spreadsheet entry, PDF-to-Excel/Word conversion, formatting, cleaning, and reliable data organization for Microsoft Excel and Google Sheets.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleHire('Data Entry')}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
              >
                Hire Me for Data Entry <ArrowRight size={16} />
              </button>
            </div>

            {/* Strictly the 8 requested Data Entry Service Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
              {DATA_ENTRY_SERVICES.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-card p-5 flex flex-col group hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {item.tag}
                    </span>
                    <FileSpreadsheet size={16} className="text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-4">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleHire('Data Entry')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors mt-auto w-fit cursor-pointer"
                  >
                    Hire Me <ArrowRight size={14} />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Fictional Sample Spreadsheet Previews */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    Sample Spreadsheet &amp; Formatting Previews
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Interactive demos using fictional sample data only to illustrate formatting, cleaning, and organization standards.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/70 w-fit">
                  <Sparkles size={13} /> Fictional Sample Data
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                {DATA_ENTRY_SAMPLES.map((demo) => (
                  <div key={demo.id} className="glass-card p-4 sm:p-5 flex flex-col gap-4 min-w-0 max-w-full overflow-hidden">
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1">
                          {demo.rowsLabel}
                        </p>
                        <h5 className="text-base font-bold text-slate-900 dark:text-white break-words">
                          {demo.title}
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed break-words">
                          {demo.description}
                        </p>
                      </div>
                    </div>

                    <div className="w-full min-w-0">
                      <SpreadsheetPreview type={demo.previewType} />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 mt-auto">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {demo.tools.map((tool, i) => (
                          <span key={tool} className="inline-flex items-center gap-1">
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <CheckCircle2 size={11} className="text-emerald-600 dark:text-emerald-400" />
                            {tool}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleHire('Data Entry')}
                        className="text-xs font-semibold text-primary hover:text-secondary inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        Hire Me <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Graphic Design Sample Lightbox Modal */}
      <AnimatePresence>
        {previewSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewSample(null)}
            className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {previewSample.filterCategory}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                    {previewSample.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewSample(null)}
                  aria-label="Close preview"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-y-auto flex-1 min-h-0">
                <img
                  src={previewSample.image}
                  alt={previewSample.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[55vh] sm:max-h-[60vh] w-full object-contain"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 shrink-0">
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {previewSample.description}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                    Demo preview · Format: {previewSample.format} · {previewSample.deliverables.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSample(null);
                    handleHire('Graphic Design');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Hire Me <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

