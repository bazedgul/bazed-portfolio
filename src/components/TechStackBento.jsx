import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { skills } from '../data/resumeData';

const TechStackBento = () => {
  const categories = [
    { key: 'frontend', title: 'Frontend', icon: '🎨', color: 'neon-cyan' },
    { key: 'backend', title: 'Backend', icon: '⚙️', color: 'neon-purple' },
    { key: 'database', title: 'Database', icon: '🗄️', color: 'neon-green' },
    { key: 'ai', title: 'AI/ML', icon: '🤖', color: 'neon-orange' },
    { key: 'tools', title: 'Tools', icon: '🛠️', color: 'neon-pink' },
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <motion.div
        className="absolute top-1/2 left-1/4 w-72 h-72 bg-neon-purple/10 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tech <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My toolkit for building modern, scalable applications
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className={catIndex === 0 ? 'lg:col-span-2' : ''}
            >
              <TiltCard color={category.color}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className={`grid ${catIndex === 0 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2'} gap-3`}>
                  {skills[category.key].map((skill, skillIndex) => (
                    <SkillChip
                      key={skill.name}
                      skill={skill}
                      index={skillIndex}
                      categoryColor={category.color}
                    />
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TiltCard = ({ children, color }) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const colorClasses = {
    'neon-cyan': 'hover:border-neon-cyan/30 hover:shadow-neon-cyan/10',
    'neon-purple': 'hover:border-neon-purple/30 hover:shadow-neon-purple/10',
    'neon-green': 'hover:border-neon-green/30 hover:shadow-neon-green/10',
    'neon-orange': 'hover:border-neon-orange/30 hover:shadow-neon-orange/10',
    'neon-pink': 'hover:border-neon-pink/30 hover:shadow-neon-pink/10',
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`
        relative h-full p-6 rounded-2xl cursor-pointer
        bg-gradient-to-br from-dark-700/80 to-dark-800/80
        backdrop-blur-xl border border-white/10
        transition-all duration-300
        hover:shadow-2xl ${colorClasses[color]}
      `}
    >
      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50}% ${50}%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
        }}
        animate={{ opacity: isHovered ? 0.5 : 0 }}
      />

      <div style={{ transform: 'translateZ(50px)' }}>{children}</div>
    </motion.div>
  );
};

const SkillChip = ({ skill, index, categoryColor }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-600/50 border border-white/5 transition-all duration-300 group-hover:border-white/20"
        style={{
          boxShadow: isHovered ? `0 0 20px ${skill.color}30` : 'none',
        }}
      >
        {/* Skill Icon/Dot */}
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: skill.color }}
        />

        {/* Skill Name */}
        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
          {skill.name}
        </span>
      </div>

      {/* Skill Level Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          y: isHovered ? 0 : 10,
          scale: isHovered ? 1 : 0.9,
        }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 glass rounded-lg text-xs text-white whitespace-nowrap z-20"
      >
        <div className="flex items-center gap-2">
          <span>Proficiency:</span>
          <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${skill.level}%`,
                backgroundColor: skill.color,
              }}
            />
          </div>
          <span style={{ color: skill.color }}>{skill.level}%</span>
        </div>
        {/* Tooltip Arrow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full border-4 border-transparent border-t-white/10" />
      </motion.div>
    </motion.div>
  );
};

export default TechStackBento;
