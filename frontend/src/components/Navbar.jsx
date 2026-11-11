import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BookOpen, MessageSquare, Info, Home, Sparkles, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

/** Magnetic button — the content shifts slightly toward the cursor */
function MagneticTab({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 500, damping: 30 });
  const springY = useSpring(y, { stiffness: 500, damping: 30 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.22);
    y.set((e.clientY - cy) * 0.22);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Shrink/blur the navbar on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home',  path: '/',      icon: Home },
    { name: 'Chat',  path: '/chat',  icon: MessageSquare },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <motion.div
        animate={{
          paddingTop:    scrolled ? '10px' : '12px',
          paddingBottom: scrolled ? '10px' : '12px',
          boxShadow: scrolled
            ? '0 8px 40px rgba(99,102,241,0.18), 0 2px 12px rgba(0,0,0,0.5)'
            : '0 4px 24px rgba(0,0,0,0.3)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full max-w-5xl rounded-full glass-nav px-5 flex items-center justify-between"
      >
        {/* ── Brand Logo ─────────────────────────────────────────────── */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30"
          >
            <BookOpen className="w-5 h-5" />
          </motion.div>
          <div className="flex items-center gap-1.5 font-bold text-lg tracking-tight text-white">
            <span>Study</span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Buddy
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
              AI
            </span>
          </div>
        </Link>

        {/* ── Desktop Nav ─────────────────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 rounded-full px-2 py-1 border border-white/5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className="relative"
              >
                {({ isActive }) => (
                  <MagneticTab>
                    <motion.span
                      whileHover={isActive ? {} : { scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      className={`
                        relative inline-flex items-center gap-2
                        px-4 py-2 rounded-full text-sm font-medium
                        select-none cursor-pointer transition-colors duration-200
                        ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}
                      `}
                    >
                      {/* Active pill background */}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/30 -z-10"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Hover glow (inactive only) */}
                      {!isActive && (
                        <motion.span
                          className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 -z-10"
                          whileHover={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                          transition={{ duration: 0.2 }}
                        />
                      )}

                      <motion.span
                        animate={{ color: isActive ? '#ffffff' : undefined }}
                        whileHover={{ color: '#c7d2fe' }}
                        className="transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                      </motion.span>

                      <span>{link.name}</span>

                      {/* Hover underline glow (inactive only) */}
                      {!isActive && (
                        <motion.span
                          className="absolute bottom-0.5 left-4 right-4 h-px bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-0"
                          whileHover={{ opacity: 0.7 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </motion.span>
                  </MagneticTab>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* ── Launch Chat CTA ─────────────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/chat">
            <motion.span
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 24px rgba(99,102,241,0.55), 0 0 48px rgba(168,85,247,0.3)',
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white
                bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
                shadow-md shadow-purple-500/20 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Launch Chat</span>
              <motion.span
                className="inline-block"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </motion.span>
          </Link>
        </div>

        {/* ── Mobile Hamburger ────────────────────────────────────────── */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
          className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileMenuOpen
              ? <motion.span key="x"   initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X    className="w-6 h-6" /></motion.span>
              : <motion.span key="ham" initial={{ rotate:  90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu className="w-6 h-6" /></motion.span>
            }
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* ── Mobile Drawer ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,   scale: 1    }}
            exit={{   opacity: 0, y: -16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="md:hidden fixed top-20 left-4 right-4 rounded-2xl glass-nav p-5 border border-white/10 shadow-2xl flex flex-col gap-3 z-40"
          >
            {navLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </NavLink>
                </motion.div>
              );
            })}
            <Link
              to="/chat"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full py-3 rounded-xl font-semibold text-center text-white bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Chatting</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
