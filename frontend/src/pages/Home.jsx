import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Sparkles,
  Zap,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  Bot,
  Layers,
  Cpu,
  CheckCircle2,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const features = [
    {
      icon: FileText,
      title: 'Instant PDF Extraction',
      description: 'Upload lecture slides, textbooks, and research papers. In-memory PyPDF parser extracts pages instantly without saving files to disk.',
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Zap,
      title: 'Real-Time Word Streaming',
      description: 'Experience low-latency responses that stream directly to your screen word-by-word powered by FastAPI StreamingResponse.',
      gradient: 'from-indigo-500 to-purple-600',
    },
    {
      icon: ShieldCheck,
      title: 'Smart 503 Retry & Fallback',
      description: 'Never get blocked by API peak load. Built-in exponential backoff retries and switches automatically to backup models.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: Bot,
      title: '100% Document Grounded',
      description: 'Strict academic prompt engineering prevents hallucinations by referencing only the text contained in your uploaded document.',
      gradient: 'from-pink-500 to-rose-600',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Upload Your PDF',
      desc: 'Drag & drop any academic document or notes. The backend extracts text in milliseconds.',
      icon: FileText,
    },
    {
      step: '02',
      title: 'Select Gemini Model',
      desc: 'Choose between ultra-fast Gemini 3.5 Flash Lite or high-intelligence Gemini 3.8 Flash.',
      icon: Cpu,
    },
    {
      step: '03',
      title: 'Chat in Real Time',
      desc: 'Ask questions, request summaries, or generate practice quizzes with instant streamed answers.',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-12 left-1/4 -translate-x-1/2 w-[550px] h-[550px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-48 right-1/4 translate-x-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-8 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium shadow-lg shadow-indigo-500/10"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
            <span>FastAPI + Google Gemini + React 19</span>
            <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.15]"
          >
            Turn Any PDF into an{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Interactive Study Partner
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
          >
            Upload lecture notes, textbooks, or research papers and chat with them in real time.
            Get instant, accurate answers strictly grounded in your materials.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <Link
              to="/chat"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600 shadow-xl shadow-indigo-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span>Start Studying Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-medium text-slate-200 glass-panel hover:bg-white/10 hover:text-white transition-all duration-300"
            >
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <span>How It Works</span>
            </Link>
          </motion.div>

          {/* Interactive Preview Card / Mockup */}
          <motion.div
            variants={itemVariants}
            className="w-full max-w-4xl pt-10"
          >
            <div className="relative rounded-2xl glass-panel p-2 sm:p-4 border border-white/10 shadow-2xl shadow-indigo-950/60 overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Study Buddy v1.0 • Gemini 3.5 Flash Lite</span>
                </div>
                <div className="text-xs text-slate-500 hidden sm:block">FastAPI Connected</div>
              </div>

              {/* Chat Demo Mockup */}
              <div className="bg-[#0b101e]/80 rounded-xl p-4 sm:p-6 text-left space-y-4 font-sans border border-white/5">
                {/* Uploaded Document Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span className="font-semibold">Cellular_Biology_Lecture_04.pdf</span>
                  <span className="text-slate-400">(4,820 words extracted)</span>
                </div>

                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-md shadow-md">
                    What is the primary role of ATP synthase in cellular respiration?
                  </div>
                </div>

                {/* Assistant Message with Streaming Simulation */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="glass-panel text-slate-200 text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-xl border border-white/10 space-y-1">
                    <p className="leading-relaxed">
                      Based on Section 4.2 of your uploaded lecture, <span className="text-indigo-300 font-semibold">ATP synthase</span> acts as a molecular turbine embedded in the inner mitochondrial membrane. It utilizes the electrochemical proton gradient created by the electron transport chain to synthesize ATP from ADP and inorganic phosphate.
                    </p>
                    <div className="pt-2 flex items-center gap-3 text-xs text-slate-400 border-t border-white/5">
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Grounded in Page 12
                      </span>
                      <span>• Streamed in 0.8s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
            Engineered for Academic Excellence
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Everything you need to master your reading list
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-2xl glass-panel p-6 border border-white/5 hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.gradient} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Simple 3-Step Workflow
          </h2>
          <p className="text-3xl font-extrabold text-white">
            From PDF to clarity in seconds
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <FadeIn key={st.step} delay={idx * 0.12}>
                <div className="relative rounded-2xl glass-panel p-8 border border-white/5 hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black text-slate-600/60 font-mono">
                        {st.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-5xl mx-auto px-6 pt-10">
        <FadeIn y={16}>
          <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-indigo-900/60 via-purple-900/60 to-slate-900/80 border border-indigo-500/30 text-center shadow-2xl shadow-indigo-950/80">
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to accelerate your learning?
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Upload your syllabus, readings, or past exams and let Study Buddy guide you through every concept.
              </p>
              <div className="pt-2">
                <Link
                  to="/chat"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 shadow-xl shadow-purple-500/30 hover:scale-105 transition-all duration-300"
                >
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <span>Open Chat Workspace</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
