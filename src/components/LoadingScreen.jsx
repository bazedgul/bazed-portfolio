import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentTech, setCurrentTech] = useState('');
  const [displayedName, setDisplayedName] = useState('');
  const [factIndex, setFactIndex] = useState(0);
  const [showFact, setShowFact] = useState(false);

  const fullName = 'Bazed Gul';

  const techStack = [
    { name: 'React.js', color: '#61DAFB', progress: 15 },
    { name: 'Laravel', color: '#FF2D20', progress: 30 },
    { name: 'Node.js', color: '#339933', progress: 45 },
    { name: 'Tailwind CSS', color: '#06B6D4', progress: 55 },
    { name: 'MongoDB', color: '#47A248', progress: 65 },
    { name: 'AI Models', color: '#bf5af2', progress: 80 },
    { name: 'Framer Motion', color: '#ff375f', progress: 90 },
    { name: 'Portfolio', color: '#00f5ff', progress: 100 },
  ];

  const funFacts = [
    "☕ 500+ cups of coffee consumed while coding",
    "🚀 10+ projects shipped to production",
    "🤖 AI enthusiast & ML integrator",
    "💻 1.5+ years of professional experience",
    "🌍 Built apps for FinTech, AgriTech & SaaS",
    "⚡ React.js specialist with Laravel backend skills",
  ];

  // Typewriter effect for name
  useEffect(() => {
    let index = 0;
    const typeTimer = setInterval(() => {
      if (index <= fullName.length) {
        setDisplayedName(fullName.slice(0, index));
        index++;
      } else {
        clearInterval(typeTimer);
      }
    }, 150);

    return () => clearInterval(typeTimer);
  }, []);

  // Progress bar with tech stack
  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    return () => clearInterval(progressTimer);
  }, [onComplete]);

  // Update current tech based on progress
  useEffect(() => {
    const currentTechItem = techStack.find(
      (tech, index) => {
        const nextTech = techStack[index + 1];
        return progress >= tech.progress && (!nextTech || progress < nextTech.progress);
      }
    ) || techStack[techStack.length - 1];

    setCurrentTech(currentTechItem.name);
  }, [progress]);

  // Rotate fun facts
  useEffect(() => {
    const factTimer = setInterval(() => {
      setShowFact(false);
      setTimeout(() => {
        setFactIndex((prev) => (prev + 1) % funFacts.length);
        setShowFact(true);
      }, 300);
    }, 2500);

    // Show first fact
    setTimeout(() => setShowFact(true), 500);

    return () => clearInterval(factTimer);
  }, []);

  // Generate particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    char: ['<', '>', '/', '{', '}', '(', ')', ';', ':', '=', '+', '*', 'const', '=>', 'fn', '[]'][Math.floor(Math.random() * 16)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: 3 + Math.random() * 4,
    delay: Math.random() * 2,
    size: 10 + Math.random() * 14,
  }));

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center overflow-hidden"
    >
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute font-mono text-neon-cyan/20 select-none pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              fontSize: `${particle.size}px`,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0, 0.5, 0],
              y: [-20, -100],
              x: [0, (Math.random() - 0.5) * 50],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            {particle.char}
          </motion.span>
        ))}
      </div>

      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-cyan/20 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px]"
        animate={{ scale: [1.3, 1, 1.3], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-lg">
        {/* Animated Logo */}
        <motion.div
          className="relative w-28 h-28 mx-auto mb-8"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15, stiffness: 100 }}
        >
          {/* Outer Ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #00f5ff, #bf5af2, #ff375f, #00f5ff)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Inner Circle */}
          <div className="absolute inset-1 rounded-full bg-dark-900 flex items-center justify-center">
            <motion.span
              className="text-4xl font-bold text-gradient"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              B
            </motion.span>
          </div>

          {/* Orbiting Dots */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: ['#00f5ff', '#bf5af2', '#ff375f'][i],
                top: '50%',
                left: '50%',
                marginLeft: '-6px',
                marginTop: '-6px',
              }}
              animate={{
                x: [0, Math.cos((i * 120 * Math.PI) / 180) * 50],
                y: [0, Math.sin((i * 120 * Math.PI) / 180) * 50],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>

        {/* Typewriter Name */}
        <div className="h-12 mb-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-gradient">{displayedName}</span>
            <motion.span
              className="inline-block w-1 h-8 ml-1 bg-neon-cyan"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </motion.h1>
        </div>

        {/* Title */}
        <motion.p
          className="text-gray-400 text-lg mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          Full Stack Developer
        </motion.p>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <motion.span
              className="text-gray-400"
              key={currentTech}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Loading <span className="text-neon-cyan">{currentTech}</span>...
            </motion.span>
            <span className="text-neon-purple font-mono">{progress}%</span>
          </div>

          <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00f5ff, #bf5af2, #ff375f)',
                backgroundSize: '200% 100%',
              }}
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                width: { duration: 0.1 },
                backgroundPosition: { duration: 2, repeat: Infinity },
              }}
            />
          </div>
        </div>

        {/* Tech Stack Icons */}
        <div className="flex justify-center gap-3 mb-8">
          {techStack.slice(0, 6).map((tech, index) => (
            <motion.div
              key={tech.name}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{
                backgroundColor: progress >= tech.progress ? `${tech.color}20` : 'rgba(255,255,255,0.05)',
                borderColor: progress >= tech.progress ? tech.color : 'transparent',
                borderWidth: 1,
                color: progress >= tech.progress ? tech.color : '#4a4a4a',
              }}
              initial={{ scale: 0, rotate: -180 }}
              animate={{
                scale: 1,
                rotate: 0,
                y: progress >= tech.progress ? [0, -5, 0] : 0,
              }}
              transition={{
                delay: index * 0.1,
                y: { duration: 0.3 }
              }}
            >
              {tech.name.charAt(0)}
            </motion.div>
          ))}
        </div>

        {/* Fun Facts */}
        <div className="h-8">
          <AnimatePresence mode="wait">
            {showFact && (
              <motion.p
                key={factIndex}
                className="text-sm text-gray-500"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {funFacts[factIndex]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Skip Button (appears after 2 seconds) */}
        <motion.button
          className="mt-6 text-xs text-gray-600 hover:text-gray-400 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          onClick={onComplete}
        >
          Press any key or click to skip
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
