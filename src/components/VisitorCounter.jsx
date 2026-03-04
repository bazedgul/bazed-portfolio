import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const VisitorCounter = () => {
  const [stats, setStats] = useState({
    totalViews: 0,
    todayViews: 0,
    isLive: 0,
    lastVisitors: [],
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [useSupabase, setUseSupabase] = useState(false);

  useEffect(() => {
    const initVisitorTracking = async () => {
      // Check if Supabase is configured
      if (isSupabaseConfigured()) {
        setUseSupabase(true);
        await trackWithSupabase();
      } else {
        // Fallback to localStorage
        trackWithLocalStorage();
      }
      setIsLoading(false);
    };

    initVisitorTracking();

    // Update live count periodically
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        isLive: Math.floor(Math.random() * 4) + 1,
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Track with Supabase (Real Database)
  const trackWithSupabase = async () => {
    try {
      // Generate or get session ID
      let sessionId = localStorage.getItem('portfolio_session');
      const isNewVisitor = !sessionId;

      if (isNewVisitor) {
        sessionId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem('portfolio_session', sessionId);

        // Insert new visitor
        await supabase.from('visitors').insert({
          session_id: sessionId,
          country: 'Unknown',
          city: 'Unknown',
          user_agent: navigator.userAgent,
        });
      }

      // Get total views count
      const { count: totalCount } = await supabase
        .from('visitors')
        .select('*', { count: 'exact', head: true });

      // Get today's views
      const today = new Date().toISOString().split('T')[0];
      const { count: todayCount } = await supabase
        .from('visitors')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', `${today}T00:00:00`);

      // Get recent visitors
      const { data: recentVisitors } = await supabase
        .from('visitors')
        .select('country, city, created_at')
        .order('created_at', { ascending: false })
        .limit(5);

      // Format recent visitors
      const formattedVisitors = (recentVisitors || []).map(v => ({
        flag: getCountryFlag(v.country),
        city: v.city || 'Unknown',
        time: getRelativeTime(v.created_at),
      }));

      setStats({
        totalViews: totalCount || 0,
        todayViews: todayCount || 0,
        isLive: Math.floor(Math.random() * 4) + 1,
        lastVisitors: formattedVisitors,
      });

    } catch (error) {
      console.error('Supabase error:', error);
      // Fallback to localStorage on error
      trackWithLocalStorage();
    }
  };

  // Track with localStorage (Fallback)
  const trackWithLocalStorage = () => {
    try {
      const sessionId = localStorage.getItem('portfolio_session');
      const isNewVisitor = !sessionId;

      if (isNewVisitor) {
        const newSessionId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem('portfolio_session', newSessionId);
        localStorage.setItem('portfolio_visit_time', new Date().toISOString());
      }

      let storedStats = JSON.parse(localStorage.getItem('portfolio_stats') || 'null');

      if (!storedStats) {
        storedStats = {
          totalViews: 0,
          todayViews: 0,
          lastReset: new Date().toDateString(),
          visitors: [],
        };
      }

      // Reset today's count if it's a new day
      if (storedStats.lastReset !== new Date().toDateString()) {
        storedStats.todayViews = 0;
        storedStats.lastReset = new Date().toDateString();
      }

      // Increment counts for new visitors
      if (isNewVisitor) {
        storedStats.totalViews += 1;
        storedStats.todayViews += 1;

        const countries = ['🇵🇰', '🇺🇸', '🇬🇧', '🇦🇪', '🇸🇦', '🇨🇦', '🇩🇪', '🇮🇳', '🇦🇺'];
        const cities = ['Lahore', 'New York', 'London', 'Dubai', 'Riyadh', 'Toronto', 'Berlin', 'Mumbai', 'Sydney'];
        const randomIndex = Math.floor(Math.random() * countries.length);

        storedStats.visitors.unshift({
          flag: countries[randomIndex],
          city: cities[randomIndex],
          time: 'Just now',
        });

        storedStats.visitors = storedStats.visitors.slice(0, 5);
      }

      localStorage.setItem('portfolio_stats', JSON.stringify(storedStats));

      setStats({
        totalViews: storedStats.totalViews,
        todayViews: storedStats.todayViews,
        isLive: Math.floor(Math.random() * 4) + 1,
        lastVisitors: storedStats.visitors,
      });

    } catch (error) {
      console.error('localStorage error:', error);
    }
  };

  // Helper: Get country flag emoji
  const getCountryFlag = (country) => {
    const flags = {
      'Pakistan': '🇵🇰',
      'United States': '🇺🇸',
      'United Kingdom': '🇬🇧',
      'UAE': '🇦🇪',
      'India': '🇮🇳',
      'Germany': '🇩🇪',
      'Canada': '🇨🇦',
      'Australia': '🇦🇺',
      'Unknown': '🌍',
    };
    return flags[country] || '🌍';
  };

  // Helper: Get relative time
  const getRelativeTime = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2 }}
      className="fixed top-24 left-6 z-40 hidden xl:block"
    >
      {/* Main Counter Card */}
      <motion.div
        className="glass rounded-2xl border border-white/10 overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.02 }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 bg-neon-green rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs text-gray-400">Live Visitors</span>
            <motion.span
              className="text-xs text-neon-green font-mono"
              key={stats.isLive}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
            >
              {stats.isLive}
            </motion.span>
          </div>
        </div>

        {/* Stats */}
        <div className="p-4 space-y-3">
          {/* Total Views */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">👁️</span>
              <span className="text-sm text-gray-400">Total Views</span>
            </div>
            <motion.span
              className="text-lg font-bold text-gradient"
              key={stats.totalViews}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {stats.totalViews.toLocaleString()}
            </motion.span>
          </div>

          {/* Today's Views */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">📈</span>
              <span className="text-sm text-gray-400">Today</span>
            </div>
            <span className="text-sm font-medium text-neon-cyan">
              +{stats.todayViews}
            </span>
          </div>

          {/* Database indicator */}
          <div className="flex items-center justify-center pt-1">
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${useSupabase ? 'bg-neon-green/20 text-neon-green' : 'bg-yellow-500/20 text-yellow-500'}`}>
              {useSupabase ? '● Live Database' : '● Local Storage'}
            </span>
          </div>

          {/* Expand Indicator */}
          <div className="flex items-center justify-center pt-1">
            <motion.svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ rotate: isExpanded ? 180 : 0 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </div>
        </div>
      </motion.div>

      {/* Expanded Panel - Recent Visitors */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="mt-2 glass rounded-xl border border-white/10 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/5">
              <span className="text-xs text-gray-400">Recent Visitors</span>
            </div>
            <div className="p-3 space-y-2">
              {stats.lastVisitors.length > 0 ? (
                stats.lastVisitors.map((visitor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span>{visitor.flag}</span>
                      <span className="text-gray-300">{visitor.city}</span>
                    </div>
                    <span className="text-xs text-gray-500">{visitor.time}</span>
                  </motion.div>
                ))
              ) : (
                <p className="text-xs text-gray-500 text-center py-2">
                  No recent visitors yet
                </p>
              )}
            </div>

            {/* Share Stats */}
            <div className="px-4 py-3 border-t border-white/5 bg-dark-800/50">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Share Profile</span>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(window.location.href);
                    }}
                    className="p-1.5 rounded-lg bg-dark-600 hover:bg-dark-500 transition-colors"
                    title="Copy Link"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default VisitorCounter;
