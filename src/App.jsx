import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FlyingTimeline from './components/FlyingTimeline';
import TechStackBento from './components/TechStackBento';
import ProjectShowcase from './components/ProjectShowcase';
import LiveStats from './components/LiveStats';
import GitHubStats from './components/GitHubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandBar from './components/CommandBar';
import LoadingScreen from './components/LoadingScreen';
import CursorFollower from './components/CursorFollower';
import BackToTop from './components/BackToTop';
import VisitorCounter from './components/VisitorCounter';

function App() {
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Handle keyboard shortcut for command bar
  useEffect(() => {
    const handleKeyDown = (e) => {
      // CMD+K or CTRL+K for command bar
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandBarOpen((prev) => !prev);
      }

      // Skip loading screen on any key press
      if (isLoading && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setIsLoading(false);
      }
    };

    // Skip loading on click
    const handleClick = () => {
      if (isLoading) {
        setIsLoading(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleClick);
    };
  }, [isLoading]);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main App */}
      <motion.div
        className="min-h-screen bg-dark-900 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Navbar */}
        <Navbar onCommandBarOpen={() => setIsCommandBarOpen(true)} />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <Hero />

          {/* About Section (Brief) */}
          <section id="about" className="py-24 relative">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  About <span className="text-gradient">Me</span>
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  I'm a results-driven Full Stack Developer with hands-on experience building
                  responsive web applications using the <span className="text-neon-cyan">MERN stack</span> and{' '}
                  <span className="text-neon-purple">Laravel</span>. I specialize in frontend development
                  with React.js, Tailwind CSS, Redux Toolkit, and RTK Query, while also proficient in
                  backend development with Node.js, Express.js, and Laravel + Inertia.js.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed mt-4">
                  Experienced across <span className="text-neon-green">fintech</span>,{' '}
                  <span className="text-neon-orange">real estate</span>, and{' '}
                  <span className="text-neon-pink">SaaS</span> domains — delivering features like
                  AI-powered lead generation tools, SDR dashboards, and wallet management systems.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Flying Experience Timeline */}
          <FlyingTimeline />

          {/* Tech Stack Bento Grid */}
          <TechStackBento />

          {/* Live Stats */}
          <LiveStats />

          {/* Project Showcase */}
          <ProjectShowcase />

          {/* GitHub Stats */}
          <GitHubStats />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Command Bar (AI Demo) */}
        <CommandBar
          isOpen={isCommandBarOpen}
          onClose={() => setIsCommandBarOpen(false)}
        />

        {/* Floating Command Bar Hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
          className="fixed bottom-6 right-6 z-40 hidden lg:block"
        >
          <motion.button
            onClick={() => setIsCommandBarOpen(true)}
            className="flex items-center gap-3 px-4 py-3 glass rounded-xl border border-white/10 hover:border-neon-cyan/30 transition-all group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <svg className="w-4 h-4 text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-white group-hover:text-neon-cyan transition-colors">
                Ask AI About Me
              </div>
              <div className="text-xs text-gray-500">
                Press <kbd className="px-1 py-0.5 bg-dark-600 rounded">Ctrl</kbd> + <kbd className="px-1 py-0.5 bg-dark-600 rounded">K</kbd>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Back to Top Button */}
        <BackToTop />

        {/* Custom Cursor (Desktop Only) */}
        <CursorFollower />

        {/* Visitor Counter (Desktop Only) */}
        <VisitorCounter />
      </motion.div>
    </>
  );
}

// Scroll Progress Bar Component
const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
      style={{
        background: 'linear-gradient(90deg, #00f5ff, #bf5af2, #ff375f)',
        scaleX: scrollProgress / 100,
      }}
    />
  );
};

export default App;
