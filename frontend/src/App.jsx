import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Chat from './pages/Chat';
import About from './pages/About';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from './hooks/useLenis';

/** Initialises Lenis smooth-scroll at the app root */
function LenisProvider() {
  useLenis();
  return null;
}

/** Scroll to top whenever the route changes */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

/** Per-page fade transition wrapper */
function AnimatedRoute({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <AnimatedRoute>
              <Home />
            </AnimatedRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <AnimatedRoute>
              <Chat />
            </AnimatedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <AnimatedRoute>
              <About />
            </AnimatedRoute>
          }
        />
        {/* 404 fallback */}
        <Route
          path="*"
          element={
            <AnimatedRoute>
              <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28">
                <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-4">
                  404
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Page Not Found</h1>
                <p className="text-slate-400 mb-8">
                  This page doesn't exist. Head back home to upload a PDF and start studying.
                </p>
                <a
                  href="/"
                  className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition-transform"
                >
                  ← Back to Home
                </a>
              </div>
            </AnimatedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 font-sans">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
