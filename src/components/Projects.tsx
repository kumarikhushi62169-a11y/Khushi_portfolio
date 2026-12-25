import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Eye, ArrowRight, X } from 'lucide-react';
import projectWeatherApp from '../assets/images/project_weather_app_1785227708626.jpg';
import projectSnakeGame from '../assets/images/project_snake_game_1785227726768.jpg';
import projectSpotify from '../assets/images/spotify_web_app_1791354126800.jpg';
import projectColorGenerator from '../assets/images/project_color_generator_1791355353912.jpg';
import projectAvatarGenerator from '../assets/images/project_avatar_generator_1791355374461.jpg';
import {
  GRAPHIC_DESIGN_SAMPLES,
  DATA_ENTRY_SAMPLES,
  type DataEntryPreviewType,
} from '../data/newServicesData';
import SpreadsheetPreview from './SpreadsheetPreview';

const projects = [
  // Frontend Projects
  {
    title: 'Weather App',
    description: 'A responsive weather application providing current conditions and forecasts for cities worldwide.',
    image: projectWeatherApp,
    tech: ['React', 'Tailwind CSS', 'OpenWeather API'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Current_weather_App',
    live: 'https://khushi-weather-app.netlify.app'
  },
  {
    title: 'Animation Counter App',
    description: 'An interactive application featuring beautiful scroll-triggered number animations and stat counters.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    tech: ['HTML/CSS', 'JavaScript', 'GSAP'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Animation-counting',
    live: 'https://khushi-animation-counter.netlify.app'
  },
  {
    title: 'Todo App',
    description: 'A task management interface with drag-and-drop functionality, local storage persistence, and filtering.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'Redux', 'CSS Modules'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Animation-counting',
    live: 'https://khushi-todo-app.netlify.app'
  },
  {
    title: 'Car Animation',
    description: 'A 2D browser-based animated car project with interactive motion, controls, and dynamic scenery.',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800',
    tech: ['HTML5 Canvas', 'JavaScript', 'CSS3'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Car-animation/tree/master',
    live: 'https://khushi-car-game.netlify.app'
  },
  {
    title: 'Animated Website',
    description: 'A modern, dynamic website built with smooth animations, engaging interactions, and responsive design.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/animated-website/tree/main',
    live: 'https://khushi-animated-website.netlify.app'
  },
  {
    title: 'Snake Game',
    description: 'Classic retro snake game rebuilt for the web with responsive design and high-score saving.',
    image: projectSnakeGame,
    tech: ['JavaScript', 'HTML/CSS'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/animated-website/tree/master',
    live: 'https://khushi-snake-game.netlify.app'
  },
  {
    title: 'Calculator App',
    description: 'A sleek, fully functional calculator web application with basic arithmetic operations and a clean UI.',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&q=80&w=800',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Calculator',
    live: 'https://khushi-calculator.netlify.app'
  },
  {
    title: 'Mouse Zoomer Effect',
    description: 'An interactive image zoomer component that follows the mouse cursor for detailed product viewing.',
    image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'CSS', 'Framer Motion'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Mouse-zoomer-project/tree/master',
    live: 'https://khushi-mouse-zoomer.netlify.app'
  },
  {
    title: 'Color Generator',
    description: 'An interactive color palette generator web application with HEX/RGB codes, live gradient generator, and one-click copy.',
    image: projectColorGenerator,
    tech: ['JavaScript', 'HTML5', 'Tailwind CSS'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Color-generator/tree/main',
    live: 'https://khushi-color-generator.netlify.app'
  },
  {
    title: 'Avatar Generator',
    description: 'A creative avatar maker web application allowing users to create, customize, and download unique vector and 3D character avatars.',
    image: projectAvatarGenerator,
    tech: ['React.js', 'Tailwind CSS', 'SVG API'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Avatar/tree/master',
    live: 'https://khushi-avatar-generator.netlify.app'
  },
  // Fullstack Projects
  {
    title: 'Employee Management System (EMS)',
    description: 'Currently working on a full-stack Employee Management System with role-based access, attendance tracking, department management, and MongoDB database integration.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB (Currently in Progress)'],
    category: 'Fullstack',
    github: 'https://github.com/kumarikhushi62169-a11y',
    live: 'https://github.com/kumarikhushi62169-a11y'
  },
  {
    title: 'E-Commerce Website',
    description: 'A full-stack e-commerce platform with product browsing, shopping cart, and secure checkout features.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    category: 'Fullstack',
    github: 'https://github.com/kumarikhushi62169-a11y/E-Commerces-Website',
    live: 'https://khushi-ecommerce.netlify.app'
  },
  {
    title: 'Real-Time Chat App',
    description: 'A full-stack messaging platform with private and group chat features, read receipts, and online status.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'Fullstack',
    github: 'https://github.com/kumarikhushi62169-a11y/Fullstack-chat-app',
    live: 'https://khushi-chat-app.netlify.app'
  },
  {
    title: 'CRUD Application',
    description: 'A robust data management dashboard supporting create, read, update, and delete operations with user auth.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    tech: ['MERN Stack', 'Tailwind', 'JWT'],
    category: 'Fullstack',
    github: 'https://github.com/kumarikhushi62169-a11y/Fullstack-Crud-Application',
    live: 'https://khushi-crud-app.netlify.app'
  },
  {
    title: 'Hospital Website',
    description: 'Secure platform for scheduling appointments, managing patient records, and tracking staff schedules.',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'Express', 'MongoDB'],
    category: 'Fullstack',
    github: 'https://github.com/kumarikhushi62169-a11y/Fullstack-Hospital-Website',
    live: 'https://khushi-hospital-website.netlify.app'
  },
  // Backend Projects
  {
    title: 'Image Gallery API',
    description: 'A RESTful API service for uploading, compressing, tagging, and retrieving high-resolution images.',
    image: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&q=80&w=800',
    tech: ['Node.js', 'Express', 'Cloudinary', 'MongoDB'],
    category: 'Backend',
    github: 'https://github.com/kumarikhushi62169-a11y/image-gallery/tree/master',
    live: 'https://khushi-image-gallery-api.netlify.app'
  },
  {
    title: 'News App',
    description: 'A backend service and application that scrapes, categorizes, and serves the latest news articles from various global sources.',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800',
    tech: ['Python', 'Django', 'PostgreSQL'],
    category: 'Backend',
    github: 'https://github.com/kumarikhushi62169-a11y/News-project',
    live: 'https://khushi-news-api.netlify.app'
  },
  {
    title: 'Spotify Website',
    description: 'A responsive music streaming web application inspired by Spotify with playlist browsing, interactive audio player, and sleek dark UI.',
    image: projectSpotify,
    tech: ['React.js', 'Tailwind CSS', 'Web Audio API'],
    category: 'Frontend',
    github: 'https://github.com/kumarikhushi62169-a11y/Spotify-website',
    live: 'https://khushi-spotify.netlify.app'
  }
];

const categories = [
  'All Projects',
  'Full stack project',
  'Frontend Development',
  'Backend Development',
  'Graphic Design',
  'Data Entry',
] as const;

type PortfolioCategory = (typeof categories)[number];

interface GalleryItem {
  title: string;
  description: string;
  image?: string;
  previewType?: DataEntryPreviewType;
  tech: string[];
  category: Exclude<PortfolioCategory, 'All Projects'>;
  github?: string;
  isSample?: boolean;
  sampleLabel?: string;
}

const mapExistingCategory = (cat: string): Exclude<PortfolioCategory, 'All Projects'> => {
  if (cat === 'Fullstack') return 'Full stack project';
  if (cat === 'Backend') return 'Backend Development';
  return 'Frontend Development';
};

const allGalleryItems: GalleryItem[] = [
  ...projects.map((p) => ({
    title: p.title,
    description: p.description,
    image: p.image,
    tech: p.tech,
    category: mapExistingCategory(p.category),
    github: p.github,
    isSample: false,
  })),
  ...GRAPHIC_DESIGN_SAMPLES.map((g) => ({
    title: g.title,
    description: g.description,
    image: g.image,
    tech: g.deliverables,
    category: 'Graphic Design' as const,
    isSample: true,
    sampleLabel: 'Sample Work',
  })),
  ...DATA_ENTRY_SAMPLES.map((d) => ({
    title: d.title,
    description: d.description,
    previewType: d.previewType,
    tech: d.tools,
    category: 'Data Entry' as const,
    isSample: true,
    sampleLabel: 'Sample Work · Fictional Data',
  })),
];

interface ProjectsProps {
  onHireService?: (service: string) => void;
}

export default function Projects({ onHireService }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filteredProjects = allGalleryItems.filter(
    (project) => activeCategory === 'All Projects' || project.category === activeCategory
  );

  const handleHire = (service: string) => {
    if (onHireService) {
      onHireService(service);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">My Projects</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-8"></div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-primary shadow-sm border border-slate-200 dark:border-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card group overflow-hidden flex flex-col h-full"
              >
                {project.previewType ? (
                  <button
                    type="button"
                    onClick={() => setPreviewItem(project)}
                    className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-900 p-3 flex items-center justify-center text-left w-full cursor-pointer"
                  >
                    <div className="w-full pointer-events-none scale-[0.98] origin-center">
                      <SpreadsheetPreview type={project.previewType} compact />
                    </div>
                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-emerald-700/90 text-white text-[10px] font-semibold uppercase tracking-wide shadow-sm">
                      {project.sampleLabel || 'Sample Work'}
                    </span>
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors z-10 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-md">
                        <Eye size={13} /> Open Demo
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {project.isSample && (
                      <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wide">
                        {project.sampleLabel || 'Sample Work'}
                      </span>
                    )}
                  </div>
                )}
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary dark:bg-primary/20 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                    {project.isSample ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewItem(project)}
                          className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors cursor-pointer"
                        >
                          <Eye size={16} /> Preview Sample
                        </button>
                        <button
                          type="button"
                          onClick={() => handleHire(project.category)}
                          className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
                        >
                          Hire Me <ArrowRight size={14} />
                        </button>
                      </>
                    ) : (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors"
                      >
                        <Github size={16} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Preview Modal for Graphic Design & Data Entry Samples */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {previewItem.sampleLabel || 'Sample Work'} · {previewItem.category}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {previewItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-5 bg-slate-50 dark:bg-slate-950 max-h-[65vh] overflow-y-auto">
                {previewItem.previewType ? (
                  <SpreadsheetPreview type={previewItem.previewType} />
                ) : (
                  <img
                    src={previewItem.image}
                    alt={previewItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[55vh] w-full object-contain rounded-xl mx-auto"
                  />
                )}
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {previewItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const targetCategory = previewItem.category;
                    setPreviewItem(null);
                    handleHire(targetCategory);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0"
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
