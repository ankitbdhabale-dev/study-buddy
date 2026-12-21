import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Search, Layers } from 'lucide-react';

const stages = [
  { icon: FileText, title: 'Extract', text: 'FastAPI receives the PDF and pypdf extracts its text in memory.' },
  { icon: Search, title: 'Match', text: 'The search endpoint ranks passages by overlap with the words in your question.' },
  { icon: Layers, title: 'Review', text: 'The workspace displays matching excerpts from the uploaded document.' },
];

export default function About() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6 max-w-5xl mx-auto">
      <p className="text-xs uppercase tracking-[0.2em] text-indigo-300 font-semibold">Project overview</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">How Study Buddy works</h1>
      <p className="mt-4 text-lg text-slate-300 max-w-3xl">A full-stack PDF study workspace built with React, Vite, FastAPI, and pypdf.</p>
      <section className="grid md:grid-cols-3 gap-5 mt-10">
        {stages.map(({icon: Icon, title, text}) => (
          <article key={title} className="glass-panel rounded-2xl p-6 border border-white/10">
            <Icon className="text-indigo-300 mb-4" size={26} />
            <h2 className="text-xl font-bold text-white">{title}</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{text}</p>
          </article>
        ))}
      </section>
      <section className="glass-panel rounded-2xl p-6 mt-8 border border-white/10 space-y-3">
        <h2 className="text-xl font-bold text-white">What to know</h2>
        <p className="text-slate-300">The deployed version searches text using word matches. Scanned PDFs may need OCR before upload. Large documents can exceed hosting request limits.</p>
        <p className="text-slate-300">PDF text is sent to the backend for extraction and included in subsequent search requests.</p>
      </section>
      <Link to="/chat" className="mt-8 inline-flex items-center gap-3 rounded-full bg-indigo-600 hover:bg-indigo-500 px-6 py-3 font-semibold text-white">Open workspace <ArrowRight size={18} /></Link>
    </main>
  );
}
