import React from 'react';
import {
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  Server,
  FileCode2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Lock,
  Globe,
  Database,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function About() {
  const architectures = [
    {
      category: 'Frontend Client',
      badge: 'Vite + React 19',
      color: 'from-blue-500 to-indigo-600',
      icon: Globe,
      points: [
        'React 19 with lightning-fast Vite build tooling and HMR',
        'Tailwind CSS v3 for responsive dark mode and glassmorphism',
        'Framer Motion for smooth spring animations and micro-interactions',
        'Direct ReadableStream reader decoding chunks in real time',
      ],
    },
    {
      category: 'FastAPI Backend Server',
      badge: 'Python 3.14 + Uvicorn',
      color: 'from-indigo-500 to-purple-600',
      icon: Server,
      points: [
        'Asynchronous FastAPI REST server with CORS middleware on :8000',
        'In-memory PDF text extraction using PyPDF (no disk writes)',
        'StreamingResponse yielding text chunks as they arrive from Gemini',
        'Input validation and structured error handling with Pydantic',
      ],
    },
    {
      category: 'AI Engine & Failover',
      badge: 'Google Gemini SDK',
      color: 'from-purple-500 to-pink-600',
      icon: Cpu,
      points: [
        'Native Google GenAI Python SDK integration with API key in .env',
        'Exponential backoff (delays of 2s, 4s, 8s) on HTTP 503 overload',
        'Automatic fallback from gemini-3.5-flash-lite to gemini-3.8-flash',
        'Strict document-grounded system prompting prevents hallucinations',
      ],
    },
  ];

  const models = [
    {
      name: 'gemini-3.5-flash-lite',
      role: 'Default / Fast',
      latency: '~250ms',
      strength: 'Ultra-low latency for rapid study QA and quick definitions.',
      recommended: true,
    },
    {
      name: 'gemini-3.5-flash',
      role: 'Balanced',
      latency: '~450ms',
      strength: 'High-speed comprehension ideal for long lecture decks and articles.',
      recommended: false,
    },
    {
      name: 'gemini-3.8-flash',
      role: 'Backup / Deep Logic',
      latency: '~650ms',
      strength: 'Complex mathematical derivations, reasoning, and synthesis.',
      recommended: false,
    },
    {
      name: 'gemini-3.1-flash-lite',
      role: 'High Speed',
      latency: '~300ms',
      strength: 'Great lightweight alternative during peak network congestion.',
      recommended: false,
    },
  ];

  const faqs = [
    {
      q: 'Are my uploaded PDF documents saved on the server?',
      a: 'No. The uploaded PDF bytes are processed entirely in-memory using Python BytesIO and PyPDF. Nothing is written to the file system or stored in a persistent database, ensuring complete privacy.',
    },
    {
      q: 'How does real-time streaming work between FastAPI and React?',
      a: 'FastAPI yields response text chunks using Starlette StreamingResponse with HTTP chunked transfer encoding. In the React frontend, the fetch response body is read as a ReadableStream using TextDecoder and appended to the UI state chunk by chunk.',
    },
    {
      q: 'How does the 503 retry and model failover work?',
      a: 'If Google Gemini returns a 503 Service Unavailable error during peak times, the backend pauses with exponential backoff (2s, 4s, 8s) up to 3 times. If the primary model remains unavailable, it automatically redirects the stream to the backup model (gemini-3.8-flash).',
    },
    {
      q: 'Can I ask questions outside the uploaded document?',
      a: 'Study Buddy is intentionally constrained to answer using ONLY the context found in your document. If a topic is not discussed in the uploaded text, the model politely lets you know rather than guessing.',
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-6xl mx-auto">
      {/* Background Orbs */}
      <div className="fixed top-20 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="fixed bottom-10 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          Technical Architecture & Design
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          How Study Buddy Works Under the Hood
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Explore the full stack pipeline connecting our high-speed FastAPI backend,
          resilient Google Gemini streaming, and modern React interface.
        </p>
      </div>

      {/* 3 Pillars Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {architectures.map((arch) => {
          const Icon = arch.icon;
          return (
            <div
              key={arch.category}
              className="rounded-2xl glass-panel p-7 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${arch.color} flex items-center justify-center text-white shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {arch.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{arch.category}</h3>
                <ul className="space-y-3">
                  {arch.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Models Comparison Section */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Intelligent Model Routing
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">
            Available Google Gemini Models
          </p>
        </div>

        <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/80 border-b border-white/10 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Model Identifier</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Est. Latency</th>
                  <th className="px-6 py-4">Optimization Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {models.map((m) => (
                  <tr key={m.name} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-indigo-300 font-semibold flex items-center gap-2">
                      {m.name}
                      {m.recommended && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-sans font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          Default
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-white">{m.role}</td>
                    <td className="px-6 py-4 font-mono text-xs text-emerald-400">{m.latency}</td>
                    <td className="px-6 py-4 text-xs text-slate-400">{m.strength}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="mb-20">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
            Got Questions?
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl glass-panel p-6 border border-white/5 space-y-2.5"
            >
              <h3 className="text-base font-bold text-white">{faq.q}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center pt-8 border-t border-white/10">
        <Link
          to="/chat"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600 shadow-xl shadow-indigo-500/20 hover:scale-105 transition-all duration-300"
        >
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span>Launch Study Session</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
