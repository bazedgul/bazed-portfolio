import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, skills, projects, experience, stats, education } from '../data/resumeData';

const CommandBar = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions] = useState([
    'Who is Bazed Gul?',
    'What are your skills?',
    'Tell me about your projects',
    'Where do you work?',
    'How can I contact you?',
    'What is your education?',
  ]);

  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      // Add welcome message if no messages
      if (messages.length === 0) {
        setMessages([{
          type: 'ai',
          content: `👋 Salam! I'm Bazed's AI assistant. Ask me anything about his skills, projects, experience, or just say hello!\n\nTry: "What can Bazed do?" or "Show me his projects"`,
          timestamp: new Date(),
        }]);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Smart AI Response Generator
  const generateResponse = (input) => {
    const lowerInput = input.toLowerCase().trim();

    // Greeting patterns
    if (/^(hi|hello|hey|salam|assalam|aoa|greetings|yo|sup)/i.test(lowerInput)) {
      const greetings = [
        "👋 Hello! Welcome to Bazed's portfolio. How can I help you today?",
        "Salam! 🙏 Great to have you here. Feel free to ask me anything about Bazed!",
        "Hey there! 👋 I'm here to tell you all about Bazed Gul. What would you like to know?",
      ];
      return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // Who is Bazed / About
    if (/who.*(is|bazed)|about.*(bazed|him|you)|introduce|tell.*about.*yourself|kaun|kon/i.test(lowerInput)) {
      return `👨‍💻 **Bazed Gul** is a Full Stack Developer based in ${personalInfo.location}.

🎯 **Specialization:**
• Frontend: React.js, TypeScript, Tailwind CSS
• Backend: Laravel, Node.js, Express.js
• AI/ML: Kimi AI, GLM Model, Groq AI, BERT

💼 **Currently:** Working as Full Stack Developer at Zikra InfoTech LLC

🎓 **Education:** ${education.degree} from ${education.institution}

He has ${stats.yearsOfExperience} years of experience building scalable web applications across FinTech, SaaS, and AgriTech domains.`;
    }

    // Skills / Tech Stack / What can you do
    if (/skill|tech|stack|technologies|know|capable|ability|kya.*aata|expertise|proficient|what.*can.*(do|build)|languages/i.test(lowerInput)) {
      const frontendSkills = skills.frontend.map(s => s.name).join(', ');
      const backendSkills = skills.backend.map(s => s.name).join(', ');
      const aiSkills = skills.ai.map(s => s.name).join(', ');

      return `🛠️ **Bazed's Tech Arsenal:**

**Frontend (Expert Level):**
${frontendSkills}

**Backend:**
${backendSkills}

**Databases:**
${skills.database.map(s => s.name).join(', ')}

**AI/ML Integration:**
${aiSkills}

**Tools & DevOps:**
${skills.tools.map(s => s.name).join(', ')}

💡 His strongest skills are **React.js** (95%) and **JavaScript** (95%)!`;
    }

    // React specific
    if (/react/i.test(lowerInput)) {
      return `⚛️ **React.js Expertise:**

Bazed is highly proficient in React.js with **95% skill level**. He has:

• Built production apps with React + TypeScript
• Expertise in Redux Toolkit & RTK Query for state management
• Experience with Framer Motion for animations
• Created custom npm packages for reusable components
• Worked with Next.js for SSR applications

📦 Check out his React projects like **Z360**, **GTM Hub**, and **AI Voice Assistant**!`;
    }

    // Laravel specific
    if (/laravel|php/i.test(lowerInput)) {
      return `🔴 **Laravel Expertise:**

Bazed has strong backend skills with Laravel:

• Built Z360 Product using Laravel + Inertia.js + React
• Proficient in Laravel's MVC architecture
• Experience with Eloquent ORM for database operations
• API development with Laravel
• PHP skill level: **75%**
• Laravel skill level: **85%**`;
    }

    // AI/ML specific
    if (/ai|ml|machine learning|artificial|model|gpt|llm/i.test(lowerInput)) {
      return `🤖 **AI/ML Experience:**

Bazed has hands-on experience with various AI technologies:

• **Kimi AI & GLM Model** - Used for AI-powered lead prospecting in GTM Hub
• **Groq AI** - Built an AI Voice Assistant with real-time speech-to-text
• **BERT** - Implemented for spam detection & sentiment analysis (Final Year Project)
• **Google Gemini** - Integrated chatbot functionality

He's passionate about combining AI with web development to create intelligent applications!`;
    }

    // Projects
    if (/project|work|portfolio|built|made|create|bana/i.test(lowerInput)) {
      const featuredProjects = projects.filter(p => p.featured);
      let response = `🚀 **Featured Projects:**\n\n`;

      featuredProjects.forEach((p, i) => {
        response += `**${i + 1}. ${p.title}** (${p.category})\n`;
        response += `   ${p.description.substring(0, 100)}...\n`;
        response += `   Tech: ${p.techStack.slice(0, 3).join(', ')}\n\n`;
      });

      response += `\n📂 Total Projects: ${projects.length}+ | Ask about any specific project!`;
      return response;
    }

    // Specific project queries
    if (/z360/i.test(lowerInput)) {
      return `🏢 **Z360 Product**

A comprehensive business management platform built at Zikra InfoTech.

**Tech Stack:** Laravel, Inertia.js, React.js

**Features:**
• Complete business management modules
• Seamless frontend-backend communication via Inertia.js
• Role-based access control
• Real-time data synchronization

This is an enterprise-grade application serving multiple business needs.`;
    }

    if (/gtm|go.to.market|lead/i.test(lowerInput)) {
      return `📊 **GTM Hub - Go-To-Market Platform**

A sales intelligence platform for B2B lead generation.

**Tech Stack:** React.js, Node.js, Kimi AI, GLM Model, Zoominfo API

**Features:**
• Zoominfo integration for lead data
• Browser extension for capturing leads
• AI-powered prospecting using Kimi & GLM models
• SDR Dashboard for tracking outreach
• Campaign management system

This platform helps sales teams generate and qualify leads automatically!`;
    }

    if (/voice|assistant|speech/i.test(lowerInput)) {
      return `🎤 **AI Voice Assistant**

A full-stack voice-enabled web assistant.

**Tech Stack:** React, Python, Flask, Groq AI, Tailwind CSS

**Features:**
• Microphone input for voice commands
• Real-time speech-to-text conversion
• AI-generated intelligent responses via Groq AI
• Voice output for responses
• Clean, modern UI

🔗 GitHub: github.com/bazedgul/AI-Assistant`;
    }

    if (/kisan|agriculture|farmer/i.test(lowerInput)) {
      return `🌾 **Kisan Connect - Agriculture Super App**

A production-grade platform for Pakistani farmers.

**Tech Stack:** React, Tailwind CSS, Node.js, Express.js, MongoDB, JWT, Twilio

**Features:**
• Seed, tractor, and fertilizer management
• Mandi rates tracking
• OTP-based login via Twilio
• Role-based dashboards
• Multilingual support (Urdu/English)

🔗 GitHub: github.com/bazedgul/kisan-app`;
    }

    // Experience / Work / Job
    if (/experience|work|job|company|career|employ|kaam|nokri|where.*(work|job)/i.test(lowerInput)) {
      let response = `💼 **Work Experience:**\n\n`;

      experience.forEach((exp, i) => {
        const badge = exp.type === 'fulltime' ? '🟢 Full-time' : '🟡 Internship';
        response += `**${exp.role}** ${badge}\n`;
        response += `📍 ${exp.company}, ${exp.location}\n`;
        response += `📅 ${exp.period}\n`;
        response += `Key: ${exp.highlights[0]}\n\n`;
      });

      return response;
    }

    // Current job
    if (/current|now|present|zikra|abhi/i.test(lowerInput)) {
      const currentJob = experience[0];
      return `🏢 **Current Position:**

**${currentJob.role}** at **${currentJob.company}**
📍 ${currentJob.location}
📅 ${currentJob.period}

**Key Responsibilities:**
${currentJob.highlights.map(h => `• ${h}`).join('\n')}

**Tech Stack:** ${currentJob.techStack.join(', ')}`;
    }

    // Contact
    if (/contact|email|phone|reach|hire|connect|linkedin|github|sampark|rabta/i.test(lowerInput)) {
      return `📬 **Contact Information:**

📧 **Email:** ${personalInfo.email}
📱 **Phone:** ${personalInfo.phone}
💼 **LinkedIn:** linkedin.com/in/bazedgul
🐙 **GitHub:** github.com/bazedgul
📍 **Location:** ${personalInfo.location}

💡 Feel free to reach out for freelance projects or full-time opportunities!`;
    }

    // Education
    if (/education|degree|university|college|study|graduate|padhai/i.test(lowerInput)) {
      return `🎓 **Education:**

**${education.degree}**
🏛️ ${education.institution}
📍 ${education.location}
📅 ${education.period}

**Activities:**
${education.achievements.map(a => `• ${a}`).join('\n')}

**Certifications:**
• Web Frontend (JavaScript, HTML5, CSS3) - LinkedIn
• English Language Course - American Communication Council`;
    }

    // Stats / Numbers
    if (/stat|number|how many|kitne|count/i.test(lowerInput)) {
      return `📊 **Quick Stats:**

⏱️ **Experience:** ${stats.yearsOfExperience} years
🚀 **Projects:** ${stats.projectsCompleted}
🏢 **Companies:** ${stats.companiesWorked}
💻 **Languages:** ${stats.techSpoken.join(', ')}
☕ **Coffee Consumed:** ${stats.coffeeConsumed} cups

And counting... 📈`;
    }

    // Location
    if (/where|location|city|country|lahore|pakistan|kahan/i.test(lowerInput)) {
      return `📍 **Location:**

Bazed is based in **${personalInfo.location}**.

🌍 He's open to:
• Remote work opportunities worldwide
• On-site positions in Pakistan
• Freelance projects from anywhere

Time Zone: PKT (UTC+5)`;
    }

    // Hire / Available
    if (/hire|available|freelance|opportunity|opening/i.test(lowerInput)) {
      return `✅ **Availability:**

Bazed is currently **available** for:

🟢 **Full-time positions** - Open to exciting opportunities
🟢 **Freelance projects** - Web apps, AI integration, SaaS development
🟢 **Contract work** - Short/Long term projects

📧 Reach out: ${personalInfo.email}
💼 LinkedIn: linkedin.com/in/bazedgul

Response time: Usually within 24 hours!`;
    }

    // Fun / Personal
    if (/fun|hobby|interest|free time|personal|like|favorite/i.test(lowerInput)) {
      return `🎮 **Beyond Coding:**

While Bazed loves building software, he also:

☕ Enjoys a good cup of coffee while coding
🎯 Participates in coding competitions
💬 Active in developer communities
📚 Continuous learner - always exploring new tech
🤖 AI enthusiast - fascinated by ML possibilities

Fun fact: He's consumed ${stats.coffeeConsumed} cups of coffee while coding!`;
    }

    // Salary / Rate (polite decline)
    if (/salary|rate|cost|charge|price|kitna.*lete/i.test(lowerInput)) {
      return `💰 **Rates & Compensation:**

For project-based or freelance work, rates depend on:
• Project complexity
• Timeline requirements
• Technology stack
• Support & maintenance needs

📧 For a detailed quote, please contact: ${personalInfo.email}

Let's discuss your project requirements!`;
    }

    // Thanks
    if (/thank|thanks|shukriya|meharbani/i.test(lowerInput)) {
      return `🙏 You're welcome!

Is there anything else you'd like to know about Bazed? Feel free to ask about his:
• Technical skills
• Projects
• Work experience
• Or anything else!`;
    }

    // Goodbye
    if (/bye|goodbye|alvida|khuda hafiz|see you/i.test(lowerInput)) {
      return `👋 Goodbye! Thanks for visiting Bazed's portfolio.

Feel free to:
📧 Email: ${personalInfo.email}
💼 Connect on LinkedIn: linkedin.com/in/bazedgul

Take care! 🚀`;
    }

    // Help
    if (/help|how.*use|kaise|guide/i.test(lowerInput)) {
      return `❓ **How to use this AI assistant:**

Just type your question naturally! Examples:

👤 **About:** "Who is Bazed?" or "Tell me about yourself"
🛠️ **Skills:** "What technologies do you know?"
💼 **Work:** "Where do you work?" or "Tell me about your experience"
🚀 **Projects:** "Show me your projects" or "Tell me about GTM Hub"
📬 **Contact:** "How can I contact you?"
🎓 **Education:** "What's your education?"

I understand both English and Roman Urdu! 🌐`;
    }

    // Default - didn't understand
    const defaultResponses = [
      `🤔 Interesting question! I'm not sure about "${input.substring(0, 30)}..."\n\nTry asking about:\n• Skills & Technologies\n• Projects (Z360, GTM Hub, etc.)\n• Work Experience\n• Contact Information\n• Education`,
      `Hmm, I might need more context for that. 🧐\n\nI can tell you about:\n• Bazed's technical skills\n• His projects and work\n• How to contact him\n• His background & education`,
      `I'm not sure I understood that correctly. 🤖\n\nSome things I can help with:\n• "What are Bazed's skills?"\n• "Tell me about his projects"\n• "Where does he work?"\n• "How can I hire him?"`,
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || isTyping) return;

    const userMessage = query.trim();
    setQuery('');

    // Add user message
    setMessages(prev => [...prev, {
      type: 'user',
      content: userMessage,
      timestamp: new Date(),
    }]);

    setIsTyping(true);

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    // Generate response
    const response = generateResponse(userMessage);

    // Add AI response with typing effect
    setMessages(prev => [...prev, {
      type: 'ai',
      content: response,
      timestamp: new Date(),
    }]);

    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  const clearChat = () => {
    setMessages([{
      type: 'ai',
      content: `🔄 Chat cleared! How can I help you today?`,
      timestamp: new Date(),
    }]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark-900/80 backdrop-blur-sm z-50"
          />

          {/* Command Bar */}
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-50 px-4 max-h-[80vh] flex flex-col"
          >
            <div className="glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-neon-cyan/10 flex flex-col max-h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                    <span className="text-lg">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Bazed's AI Assistant</h3>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                      <p className="text-xs text-gray-400">Online • Ask me anything</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={clearChat}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                    title="Clear chat"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[200px] max-h-[400px]">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-900'
                          : 'bg-dark-700 text-white'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line leading-relaxed">
                        {message.content}
                      </p>
                      <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-dark-900/60' : 'text-gray-500'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-dark-700 rounded-2xl px-4 py-3">
                      <div className="flex items-center gap-1">
                        <motion.span
                          className="w-2 h-2 bg-neon-cyan rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-neon-purple rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-neon-pink rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              {messages.length <= 1 && (
                <div className="px-4 pb-3 flex-shrink-0">
                  <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.slice(0, 4).map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="px-3 py-1.5 bg-dark-600/50 hover:bg-dark-600 rounded-lg text-xs text-gray-300 hover:text-white transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type your message..."
                    disabled={isTyping}
                    className="flex-1 bg-dark-700 px-4 py-3 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all disabled:opacity-50"
                  />
                  <motion.button
                    type="submit"
                    disabled={isTyping || !query.trim()}
                    className="p-3 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-xl text-dark-900 disabled:opacity-50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </motion.button>
                </div>
              </form>

              {/* Footer */}
              <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 flex-shrink-0">
                <span>Press <kbd className="px-1.5 py-0.5 bg-dark-600 rounded">ESC</kbd> to close</span>
                <span>Powered by Local AI</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandBar;
