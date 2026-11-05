import React, { useState, useRef, useEffect } from 'react';
import {
  UploadCloud,
  FileText,
  Send,
  Trash2,
  Sparkles,
  Bot,
  User,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Cpu,
  Layers,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BACKEND_URL = 'http://localhost:8000';

const AVAILABLE_MODELS = [
  { id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash Lite', tag: 'Fastest & Lightweight' },
  { id: 'gemini-3.5-flash', name: 'Gemini 3.5 Flash', tag: 'Balanced' },
  { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', tag: 'High Intelligence' },
  { id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash Lite', tag: 'High Speed' },
];

export default function Chat() {
  // Document state
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfText, setPdfText] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  // Chat state
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash-lite');
  const [messages, setMessages] = useState([]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamError, setStreamError] = useState('');

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  // Handle Drag & Drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Upload PDF to backend POST /upload
  const handleFileUpload = async (file) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }

    setUploadError('');
    setIsUploading(true);
    setPdfFile(file);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${BACKEND_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Upload failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!data.text || data.text.trim() === '') {
        setUploadError('Could not extract text from this PDF. It may be scanned or empty.');
        setPdfText('');
      } else {
        setPdfText(data.text);
        setPdfName(data.filename || file.name);
        setWordCount(data.word_count || data.text.split(/\s+/).length);
        setUploadError('');
      }
    } catch (err) {
      console.error('Upload Error:', err);
      setUploadError(
        err.message.includes('Failed to fetch')
          ? 'Cannot connect to backend server at http://localhost:8000. Is the FastAPI server running?'
          : err.message
      );
      setPdfText('');
    } finally {
      setIsUploading(false);
    }
  };

  // Reset document
  const handleResetDocument = () => {
    setPdfFile(null);
    setPdfText('');
    setPdfName('');
    setWordCount(0);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Send Question to backend POST /ask with streaming response
  const handleSendQuestion = async (questionToSend) => {
    const question = (questionToSend || inputQuestion).trim();
    if (!question || isStreaming) return;

    if (!pdfText) {
      setUploadError('Please upload a PDF document first before asking questions.');
      return;
    }

    setInputQuestion('');
    setStreamError('');

    // Append User Message
    const userMessageId = `user-${Date.now()}`;
    const assistantMessageId = `assistant-${Date.now()}`;

    setMessages((prev) => [
      ...prev,
      {
        id: userMessageId,
        role: 'user',
        content: question,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isGenerating: true,
      },
    ]);

    setIsStreaming(true);
    const startTime = performance.now();

    try {
      const response = await fetch(`${BACKEND_URL}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: question,
          text: pdfText,
          model: selectedModel,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Server returned ${response.status}`);
      }

      if (!response.body) {
        throw new Error('ReadableStream not supported by this browser.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedText += chunk;

        // Update assistant message with streaming chunk
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? { ...msg, content: accumulatedText, isGenerating: true }
              : msg
          )
        );
      }

      const duration = ((performance.now() - startTime) / 1000).toFixed(2);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? { ...msg, isGenerating: false, duration: duration }
            : msg
        )
      );
    } catch (err) {
      console.error('Streaming error:', err);
      const errorMessage = err.message.includes('Failed to fetch')
        ? 'Cannot reach backend at http://localhost:8000. Ensure the FastAPI backend is running.'
        : `Error generating response: ${err.message}`;

      setStreamError(errorMessage);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: errorMessage,
                isGenerating: false,
                isError: true,
              }
            : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const promptSuggestions = [
    'Summarize this document into 4 key takeaways',
    'What are the core concepts and definitions discussed?',
    'Create 3 practice quiz questions based on this text',
    'Explain the most challenging concept in simple terms',
  ];

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 max-w-6xl mx-auto flex flex-col">
      {/* Background Orbs */}
      <div className="fixed top-24 left-1/3 -translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-12 right-1/4 translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Header bar: Document upload & Model selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* PDF Upload / Loaded Box */}
        <div className="lg:col-span-2">
          {!pdfText ? (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 p-6 flex flex-col items-center justify-center text-center cursor-pointer ${
                dragActive
                  ? 'border-indigo-400 bg-indigo-500/10 scale-[1.01]'
                  : 'border-indigo-500/30 hover:border-indigo-400/60 bg-slate-900/60'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />

              {isUploading ? (
                <div className="flex flex-col items-center gap-3 py-4">
                  <Loader2 className="w-9 h-9 text-indigo-400 animate-spin" />
                  <p className="text-sm font-medium text-indigo-300">
                    Extracting text from PDF with PyPDF...
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shadow-md">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">
                      Upload your study document (PDF)
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Drag & drop your file here or click to browse (Max 50MB)
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl glass-panel p-5 border border-indigo-500/30 bg-gradient-to-r from-slate-900/80 to-indigo-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/20">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white tracking-tight truncate max-w-xs sm:max-w-sm">
                      {pdfName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Ready
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {wordCount.toLocaleString()} words extracted & grounded for Gemini Q&A
                  </p>
                </div>
              </div>

              <button
                onClick={handleResetDocument}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white glass-panel hover:bg-white/10 transition-colors flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Change PDF</span>
              </button>
            </div>
          )}

          {uploadError && (
            <div className="mt-3 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{uploadError}</span>
            </div>
          )}
        </div>

        {/* Model Selection Card */}
        <div className="rounded-2xl glass-panel p-5 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-400" />
                AI Model Engine
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                503 Failover Active
              </span>
            </div>

            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 font-medium cursor-pointer"
            >
              {AVAILABLE_MODELS.map((m) => (
                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                  {m.name} ({m.tag})
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
            <span>Fallback Model:</span>
            <span className="text-indigo-300 font-mono">gemini-3.8-flash</span>
          </div>
        </div>
      </div>

      {/* Main Chat Conversation Container */}
      <div className="flex-1 rounded-3xl glass-panel border border-white/10 flex flex-col min-h-[500px] overflow-hidden shadow-2xl">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-white/10 bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
              AI
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Interactive Q&A Session</h2>
              <p className="text-xs text-slate-400">
                {pdfText
                  ? `Sourced exclusively from "${pdfName}"`
                  : 'Awaiting document upload'}
              </p>
            </div>
          </div>

          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-white/5 rounded-xl transition-colors text-xs flex items-center gap-1.5"
              title="Clear chat history"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Clear Chat</span>
            </button>
          )}
        </div>

        {/* Message Thread Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {messages.length === 0 ? (
            <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 mb-4 shadow-lg shadow-indigo-500/10">
                <Bot className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                {pdfText ? 'Ask anything about your document' : 'Upload a PDF to get started'}
              </h3>
              <p className="text-sm text-slate-400 max-w-md mb-8">
                {pdfText
                  ? 'Your document is indexed and ready. Pick a quick prompt below or type your own question.'
                  : 'Once uploaded, you can ask for explanations, formula derivations, summaries, and practice questions.'}
              </p>

              {pdfText && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl w-full">
                  {promptSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSendQuestion(suggestion)}
                      className="p-3 rounded-xl glass-panel hover:bg-indigo-500/15 border border-white/5 hover:border-indigo-500/30 text-left text-xs text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-between group"
                    >
                      <span>{suggestion}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3.5 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md shadow-purple-500/20">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-2xl px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-sm shadow-md'
                      : msg.isError
                      ? 'bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-tl-sm'
                      : 'glass-panel border border-white/10 text-slate-200 rounded-tl-sm'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.content}
                    {msg.isGenerating && (
                      <span className="inline-block w-2 h-4 ml-1 bg-indigo-400 animate-pulse align-middle" />
                    )}
                  </div>

                  <div className="mt-2 pt-1.5 flex items-center justify-between gap-4 text-[11px] text-slate-400 border-t border-white/5">
                    <span>{msg.timestamp}</span>
                    {msg.duration && (
                      <span className="text-indigo-300 font-mono">
                        ⚡ Streamed in {msg.duration}s
                      </span>
                    )}
                  </div>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-slate-900/60 backdrop-blur-md">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendQuestion();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              disabled={!pdfText || isStreaming}
              placeholder={
                !pdfText
                  ? 'Please upload a PDF document above to start chatting...'
                  : isStreaming
                  ? 'Streaming answer from Gemini...'
                  : 'Ask a question about the uploaded document (e.g. "Explain theorem 2")...'
              }
              className="flex-1 glass-input rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 transition-all font-sans"
            />

            <button
              type="submit"
              disabled={!pdfText || !inputQuestion.trim() || isStreaming}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-semibold text-sm hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/25 hover:shadow-purple-500/35 transition-all duration-300 flex items-center gap-2 shrink-0 hover:scale-[1.02] active:scale-[0.98]"
            >
              {isStreaming ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span className="hidden sm:inline">Streaming...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-2.5 px-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Answers are generated using document text only.</span>
            <span>Press Enter to send</span>
          </div>
        </div>
      </div>
    </div>
  );
}
