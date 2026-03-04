import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { projects } from '../data/resumeData';

const ProjectShowcase = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(projects.map((p) => p.category))];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[150px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            A showcase of my work across different domains
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === category
                    ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-900'
                    : 'glass text-gray-400 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isHovered={hoveredProject === project.id}
                onHover={() => setHoveredProject(project.id)}
                onLeave={() => setHoveredProject(null)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index, isHovered, onHover, onLeave }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const categoryColors = {
    Enterprise: 'from-blue-500 to-cyan-500',
    SaaS: 'from-purple-500 to-pink-500',
    'AI/ML': 'from-green-500 to-emerald-500',
    AgriTech: 'from-yellow-500 to-orange-500',
    Productivity: 'from-red-500 to-rose-500',
  };

  const categoryIcons = {
    Enterprise: '🏢',
    SaaS: '☁️',
    'AI/ML': '🤖',
    AgriTech: '🌾',
    Productivity: '📋',
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{ y, opacity }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`group relative ${project.featured ? 'md:col-span-1' : ''}`}
    >
      <div
        className={`
          h-full p-6 rounded-2xl border transition-all duration-500
          bg-gradient-to-br from-dark-700/80 to-dark-800/80
          backdrop-blur-xl
          ${isHovered
            ? 'border-neon-cyan/30 shadow-2xl shadow-neon-cyan/10 -translate-y-2'
            : 'border-white/5'
          }
        `}
      >
        {/* Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[project.category]} text-white`}
          >
            <span>{categoryIcons[project.category]}</span>
            {project.category}
          </span>

          {project.featured && (
            <span className="px-2 py-0.5 bg-neon-cyan/20 text-neon-cyan text-xs rounded-full">
              Featured
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack Mini Preview */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-2">Tech Stack</div>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
            {project.techStack.length > 5 && (
              <span className="px-2 py-1 bg-dark-600 rounded-md text-xs text-neon-cyan border border-neon-cyan/20">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex gap-3 mt-auto pt-4 border-t border-white/5">
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-gray-400 hover:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GitHubIcon />
              Code
            </motion.a>
          )}
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-lg text-sm text-dark-900 font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLinkIcon />
              Live Demo
            </motion.a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-gray-500">
              <LockIcon />
              Private Project
            </span>
          )}
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 245, 255, 0.05) 0%, transparent 70%)',
          }}
        />
      </div>
    </motion.div>
  );
};

const TechBadge = ({ tech }) => {
  const techColors = {
    'React': '#61DAFB',
    'React.js': '#61DAFB',
    'Laravel': '#FF2D20',
    'Node.js': '#339933',
    'Python': '#3776AB',
    'MongoDB': '#47A248',
    'Tailwind CSS': '#06B6D4',
    'Express.js': '#000000',
    'Inertia.js': '#9553E9',
    'JWT': '#000000',
    'Flask': '#000000',
    'Groq AI': '#00f5ff',
    'Kimi AI': '#00f5ff',
    'GLM Model': '#bf5af2',
    'BERT': '#ff9f0a',
    'Google Gemini': '#4285F4',
    'Twilio': '#F22F46',
    'Zoominfo API': '#0058DC',
    'Browser Extension': '#4285F4',
    'SpeechRecognition': '#30d158',
  };

  const color = techColors[tech] || '#6b7280';

  return (
    <span
      className="px-2 py-1 rounded-md text-xs border transition-all duration-300 hover:scale-105"
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}30`,
        color: color,
      }}
    >
      {tech}
    </span>
  );
};

// Icon Components
const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

export default ProjectShowcase;
