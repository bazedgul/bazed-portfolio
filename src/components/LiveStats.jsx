import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { stats } from '../data/resumeData';

const LiveStats = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const statsData = [
    {
      label: 'Years of Experience',
      value: 1.5,
      suffix: '+',
      icon: '⏱️',
      color: 'neon-cyan',
      description: 'Building digital experiences',
    },
    {
      label: 'Projects Completed',
      value: 10,
      suffix: '+',
      icon: '🚀',
      color: 'neon-purple',
      description: 'From concept to deployment',
    },
    {
      label: 'Companies Worked',
      value: 3,
      suffix: '',
      icon: '🏢',
      color: 'neon-green',
      description: 'Diverse industry experience',
    },
    {
      label: 'Tech Languages',
      value: 4,
      suffix: '+',
      icon: '💻',
      color: 'neon-orange',
      description: 'JS, PHP, Python, TS & more',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[150px]"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            By the <span className="text-gradient">Numbers</span>
          </h2>
          <p className="text-gray-400">A quick snapshot of my journey</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Tech Languages Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Languages I Speak</h3>
            <span className="text-sm text-gray-400">Tech Fluency</span>
          </div>

          <div className="flex flex-wrap gap-4">
            {stats.techSpoken.map((lang, index) => (
              <motion.div
                key={lang}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex items-center gap-2 px-4 py-2 bg-dark-600/50 rounded-xl border border-white/10 hover:border-neon-cyan/30 transition-all"
              >
                <span className="text-2xl">{getLanguageEmoji(lang)}</span>
                <span className="font-medium text-white">{lang}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const StatCard = ({ stat, index, isInView }) => {
  const colorClasses = {
    'neon-cyan': 'from-neon-cyan/20 to-transparent border-neon-cyan/20 hover:border-neon-cyan/40',
    'neon-purple': 'from-neon-purple/20 to-transparent border-neon-purple/20 hover:border-neon-purple/40',
    'neon-green': 'from-neon-green/20 to-transparent border-neon-green/20 hover:border-neon-green/40',
    'neon-orange': 'from-neon-orange/20 to-transparent border-neon-orange/20 hover:border-neon-orange/40',
  };

  const textColors = {
    'neon-cyan': 'text-neon-cyan',
    'neon-purple': 'text-neon-purple',
    'neon-green': 'text-neon-green',
    'neon-orange': 'text-neon-orange',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`
        relative p-6 rounded-2xl border transition-all duration-300
        bg-gradient-to-b ${colorClasses[stat.color]}
      `}
    >
      {/* Icon */}
      <div className="text-3xl mb-4">{stat.icon}</div>

      {/* Animated Number */}
      <div className="mb-2">
        <AnimatedNumber
          value={stat.value}
          suffix={stat.suffix}
          isInView={isInView}
          color={textColors[stat.color]}
        />
      </div>

      {/* Label */}
      <h3 className="text-white font-medium mb-1">{stat.label}</h3>
      <p className="text-gray-500 text-sm">{stat.description}</p>
    </motion.div>
  );
};

const AnimatedNumber = ({ value, suffix, isInView, color }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, value]);

  const formatValue = (val) => {
    if (Number.isInteger(value)) {
      return Math.round(val);
    }
    return val.toFixed(1);
  };

  return (
    <span className={`text-4xl md:text-5xl font-bold ${color}`}>
      {formatValue(displayValue)}
      {suffix}
    </span>
  );
};

const getLanguageEmoji = (lang) => {
  const emojis = {
    JavaScript: '🟨',
    PHP: '🐘',
    Python: '🐍',
    TypeScript: '🔷',
  };
  return emojis[lang] || '💻';
};

export default LiveStats;
