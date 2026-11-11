import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';

/**
 * DropZone – accessible drag-and-drop PDF upload component with:
 *   • animated border pulse on drag-enter
 *   • simulated progress bar while awaiting the backend
 *   • success / error states with icons
 *
 * Props:
 *   onUpload(file)  – called with the File object when user picks/drops a PDF
 *   isUploading     – boolean, shows progress bar when true
 *   uploadProgress  – 0-100 controlled progress value
 *   uploadError     – string error message
 *   pdfName         – name of successfully loaded document (shows success state)
 *   wordCount       – word count to show in success state
 *   onReset()       – called when user clicks "Change PDF"
 */
export default function DropZone({
  onUpload,
  isUploading,
  uploadProgress,
  uploadError,
  pdfName,
  wordCount,
  onReset,
}) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      const file = e.dataTransfer.files?.[0];
      if (file) onUpload(file);
    },
    [onUpload]
  );

  const handleFileChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (file) onUpload(file);
    },
    [onUpload]
  );

  // ── Idle / drag-hover state ───────────────────────────────────────────────
  const idle = !isUploading && !pdfName && !uploadError;
  const hasError = !!uploadError && !isUploading && !pdfName;
  const hasSuccess = !!pdfName && !isUploading;

  return (
    <div className="space-y-3">
      <AnimatePresence mode="wait">

        {/* ── SUCCESS STATE ─────────────────────────────────────────────── */}
        {hasSuccess && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-gradient-to-r from-slate-900/80 to-indigo-950/40 border border-indigo-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl shadow-indigo-500/5"
          >
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                  <FileText className="w-6 h-6" />
                </div>
                {/* Green tick badge */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-white tracking-tight truncate max-w-[200px] sm:max-w-xs">
                    {pdfName}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                    Ready
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {wordCount.toLocaleString()} words extracted &amp; indexed for Gemini Q&amp;A
                </p>
              </div>
            </div>

            <button
              onClick={onReset}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white glass-panel hover:bg-white/10 border border-white/10 transition-all duration-200"
            >
              <X className="w-3.5 h-3.5" />
              Change PDF
            </button>
          </motion.div>
        )}

        {/* ── UPLOADING / PROGRESS STATE ─────────────────────────────────── */}
        {isUploading && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl glass-panel border border-indigo-500/30 p-6 space-y-4"
          >
            <div className="flex items-center gap-3">
              {/* Spinning PDF icon */}
              <div className="relative w-10 h-10 shrink-0">
                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(99,102,241,0.15)" strokeWidth="3" />
                  <motion.circle
                    cx="18" cy="18" r="15" fill="none"
                    stroke="url(#progressGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="94.25"
                    strokeDashoffset={94.25 - (94.25 * uploadProgress) / 100}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Extracting PDF text…</p>
                <p className="text-xs text-slate-400 mt-0.5">PyPDF is parsing your document page by page</p>
              </div>
              <span className="text-sm font-bold text-indigo-300 font-mono shrink-0">
                {uploadProgress}%
              </span>
            </div>

            {/* Progress track */}
            <div className="relative h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                initial={{ width: '0%' }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
              {/* Shimmer overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        )}

        {/* ── IDLE / DROP TARGET STATE ───────────────────────────────────── */}
        {(idle || hasError) && !isUploading && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Upload PDF"
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            className={`
              relative group rounded-2xl border-2 border-dashed cursor-pointer
              transition-all duration-300 overflow-hidden
              flex flex-col items-center justify-center text-center
              px-6 py-10 outline-none
              ${dragActive
                ? 'border-indigo-400 bg-indigo-500/10 scale-[1.015]'
                : hasError
                  ? 'border-rose-500/40 bg-rose-500/5 hover:border-rose-400/60'
                  : 'border-indigo-500/25 bg-slate-900/50 hover:border-indigo-400/50 hover:bg-indigo-500/5'
              }
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Animated glow ring on drag */}
            <AnimatePresence>
              {dragActive && (
                <motion.div
                  key="glow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 60px rgba(99,102,241,0.15), 0 0 40px rgba(99,102,241,0.1)',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Icon */}
            <motion.div
              animate={dragActive ? { scale: 1.15, y: -4 } : { scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`w-16 h-16 rounded-2xl mb-4 flex items-center justify-center shadow-lg transition-colors duration-300 ${
                hasError
                  ? 'bg-rose-500/15 border border-rose-500/20 text-rose-400'
                  : 'bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 group-hover:from-indigo-500/30 group-hover:to-purple-500/30'
              }`}
            >
              <UploadCloud className="w-7 h-7" />
            </motion.div>

            {/* Text */}
            <p className="text-base font-semibold text-white mb-1">
              {dragActive ? 'Release to upload!' : 'Drop your PDF here'}
            </p>
            <p className="text-xs text-slate-400 mb-4">
              or{' '}
              <span className="text-indigo-400 font-semibold underline-offset-2 hover:underline">
                click to browse
              </span>{' '}
              your files · PDF only · Max 50 MB
            </p>

            {/* File type badge row */}
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                .PDF
              </span>
              <span className="text-slate-500">lecture slides • textbooks • research papers</span>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Error message below the zone */}
      <AnimatePresence>
        {uploadError && !pdfName && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{uploadError}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
