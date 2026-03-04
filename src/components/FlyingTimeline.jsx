import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { experience } from '../data/resumeData';

const FlyingTimeline = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Calculate position of the glowing dot along the path
  const dotY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative py-32 overflow-hidden" ref={containerRef}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My <span className="text-gradient">Journey</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          From intern to full stack developer — watch my career path unfold
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* SVG Flying Path */}
        <svg
          className="absolute left-1/2 top-0 h-full w-20 -translate-x-1/2 hidden md:block"
          viewBox="0 0 80 800"
          preserveAspectRatio="none"
        >
          {/* Background Path */}
          <path
            d="M40 0 Q60 100 40 200 Q20 300 40 400 Q60 500 40 600 Q20 700 40 800"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
          />
          {/* Animated Glowing Path */}
          <motion.path
            d="M40 0 Q60 100 40 200 Q20 300 40 400 Q60 500 40 600 Q20 700 40 800"
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ pathLength }}
          />
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00f5ff" />
              <stop offset="50%" stopColor="#bf5af2" />
              <stop offset="100%" stopColor="#ff375f" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* Glowing Dot */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-6 h-6 hidden md:block z-10"
          style={{ top: dotY }}
        >
          <div className="w-full h-full bg-neon-cyan rounded-full animate-pulse shadow-lg shadow-neon-cyan/50" />
          <div className="absolute inset-0 bg-neon-cyan rounded-full animate-ping opacity-25" />
        </motion.div>

        {/* Timeline Cards */}
        <div className="space-y-16 md:space-y-24">
          {experience.map((exp, index) => (
            <TimelineCard
              key={exp.id}
              experience={exp}
              index={index}
              isEven={index % 2 === 0}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineCard = ({ experience, index, isEven, scrollYProgress }) => {
  const cardRef = useRef(null);
  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const opacity = useTransform(cardProgress, [0, 0.5, 1], [0, 1, 1]);
  const x = useTransform(
    cardProgress,
    [0, 0.5, 1],
    [isEven ? -100 : 100, 0, 0]
  );
  const scale = useTransform(cardProgress, [0, 0.5, 1], [0.8, 1, 1]);
  const rotateY = useTransform(
    cardProgress,
    [0, 0.5, 1],
    [isEven ? -15 : 15, 0, 0]
  );

  const roleColors = {
    fulltime: 'from-neon-cyan to-neon-purple',
    internship: 'from-neon-orange to-neon-pink',
  };

  return (
    <motion.div
      ref={cardRef}
      className={`flex items-center gap-8 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-col`}
      style={{ opacity }}
    >
      {/* Date Badge (Mobile: Top, Desktop: Side) */}
      <motion.div
        className={`md:w-1/3 flex ${isEven ? 'md:justify-end' : 'md:justify-start'} justify-center`}
        style={{ x: useTransform(x, (v) => v * 0.5) }}
      >
        <div className="glass px-6 py-3 rounded-full">
          <span className="text-sm font-mono text-neon-cyan">{experience.period}</span>
        </div>
      </motion.div>

      {/* Dot Connector (Desktop only) */}
      <div className="hidden md:flex w-20 justify-center relative">
        <motion.div
          className="w-4 h-4 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple z-10"
          style={{ scale }}
          whileHover={{ scale: 1.5 }}
        />
      </div>

      {/* Card */}
      <motion.div
        className="md:w-1/3 w-full perspective"
        style={{ x, scale, rotateY }}
      >
        <motion.div
          className="glass rounded-2xl p-6 border border-white/5 hover:border-neon-cyan/30 transition-all duration-300 preserve-3d"
          whileHover={{
            y: -5,
            boxShadow: '0 20px 40px rgba(0, 245, 255, 0.1)',
          }}
        >
          {/* Role Badge */}
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 bg-gradient-to-r ${roleColors[experience.type]} text-dark-900`}>
            {experience.type === 'fulltime' ? 'Full-time' : 'Internship'}
          </div>

          {/* Role & Company */}
          <h3 className="text-xl font-bold text-white mb-1">{experience.role}</h3>
          <p className="text-neon-purple font-medium mb-2">{experience.company}</p>
          <p className="text-gray-500 text-sm mb-4">{experience.location}</p>

          {/* Highlights */}
          <ul className="space-y-2 mb-4">
            {experience.highlights.slice(0, 3).map((highlight, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-2 text-sm text-gray-400"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
              >
                <span className="text-neon-cyan mt-1">&#8226;</span>
                {highlight}
              </motion.li>
            ))}
          </ul>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2">
            {experience.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs bg-dark-600 rounded-md text-gray-300 border border-white/5"
              >
                {tech}
              </span>
            ))}
            {experience.techStack.length > 4 && (
              <span className="px-2 py-1 text-xs bg-dark-600 rounded-md text-neon-cyan border border-neon-cyan/20">
                +{experience.techStack.length - 4}
              </span>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default FlyingTimeline;
