import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Search, Layers, CheckCircle2, Sparkles } from 'lucide-react';

const features = [
  { icon: FileText, title: 'Bring your readings', description: 'Upload a text-based PDF of your notes, textbook chapters, or research papers.' },
  { icon: Search, title: 'Find relevant passages', description: 'Ask a question and quickly surface passages with matching terms from your document.' },
  { icon: Layers, title: 'Review in context', description: 'Read the original excerpts and return to your source material as you study.' },
];

export default function Home() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6">
      <section className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center py-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <Sparkles size={16} /> Study workspace
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Your readings, <span className="bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">within reach.</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
            Turn a PDF into a searchable study workspace. Ask a question and find relevant passages in your own materials.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/chat" className="inline-flex items-center gap-3 rounded-full bg-indigo-600 hover:bg-indigo-500 px-6 py-3 font-semibold text-white transition">
              Open workspace <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full glass-panel px-6 py-3 text-slate-200">
              <BookOpen size={18} /> How it works
            </Link>
          </div>
        </div>
        <div className="glass-panel rounded-3xl border border-white/10 p-5 sm:p-7 shadow-2xl shadow-indigo-950/40">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-300">Example session</span>
            <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-indigo-400" /><i className="h-2.5 w-2.5 rounded-full bg-purple-400" /><i className="h-2.5 w-2.5 rounded-full bg-pink-400" /></span>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4 text-slate-200">
            <FileText className="text-indigo-300 shrink-0" size={22} /> Biology notes.pdf
          </div>
          <p className="ml-auto mt-5 max-w-sm rounded-2xl rounded-tr-sm bg-indigo-600/80 px-4 py-3 text-sm text-white">What is photosynthesis?</p>
          <div className="mt-5 rounded-2xl rounded-tl-sm border border-white/10 bg-slate-950/40 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 mb-2"><CheckCircle2 size={15} /> Matching passage</div>
            <p className="text-sm leading-relaxed text-slate-300">Photosynthesis is the process by which plants use light energy to produce sugars.</p>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto pt-16">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-indigo-300">The workflow</p>
        <h2 className="mt-3 mb-7 text-3xl font-bold text-white">From PDF to relevant passages</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {features.map(({icon: Icon, title, description}, index) => (
            <article key={title} className="glass-panel rounded-2xl border border-white/10 p-6">
              <div className="flex justify-between items-center mb-5"><Icon className="text-indigo-300" size={26} /><span className="text-xs font-mono text-slate-400">0{index + 1}</span></div>
              <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
