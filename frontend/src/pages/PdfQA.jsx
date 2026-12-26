import React, { useState, useRef, useEffect } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { UploadZone } from '../components/UploadZone';
import { AiDisclaimer } from '../components/AiDisclaimer';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import api from '../services/api';
import { MessageSquare, Send, RefreshCw, FileText, Bot, User, Loader2 } from 'lucide-react';

export const PdfQA = () => {
  const [file, setFile] = useState(null);
  const [session, setSession] = useState(null);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loadingAnswer, setLoadingAnswer] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loadingAnswer]);

  const handleUpload = async (uploadedFile) => {
    if (!uploadedFile) return;
    setFile(uploadedFile);
    setUploadError('');
    setLoadingUpload(true);

    const formData = new FormData();
    formData.append('file', uploadedFile);

    try {
      const res = await api.post('/api/pdfqa/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSession(res.data);
      setMessages([
        {
          sender: 'bot',
          text: `Document "${res.data.filename}" indexed (${res.data.page_count} pages, ${res.data.word_count.toLocaleString()} words). What would you like to know about it?`,
          citations: [],
        },
      ]);
    } catch (err) {
      setUploadError(err.response?.data?.detail || 'Failed to index PDF document.');
      setFile(null);
    } finally {
      setLoadingUpload(false);
    }
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim() || !session || loadingAnswer) return;

    const userQ = question.trim();
    setQuestion('');
    setMessages((prev) => [...prev, { sender: 'user', text: userQ }]);
    setLoadingAnswer(true);

    try {
      const res = await api.post('/api/pdfqa/ask', {
        session_id: session.session_id,
        question: userQ,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: res.data.answer,
          citations: res.data.cited_pages || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: err.response?.data?.detail || 'Error retrieving response from the document.',
          citations: [],
          isError: true,
        },
      ]);
    } finally {
      setLoadingAnswer(false);
    }
  };

  const handleReset = async () => {
    if (session) {
      try {
        await api.delete(`/api/pdfqa/session/${session.session_id}`);
      } catch (e) {
        // Handled silently
      }
    }
    setFile(null);
    setSession(null);
    setMessages([]);
    setQuestion('');
    setUploadError('');
  };

  return (
    <AppShell maxWidth="max-w-5xl">
      <PageHeader
        icon={<MessageSquare className="w-5 h-5" />}
        tone="emerald"
        title="PDF Question & Answer"
        description="Ask multi-turn factual questions directly from your PDF with verifiable page citations."
        right={
          session && (
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Upload New PDF</span>
            </Button>
          )
        }
      />

      {!session ? (
        <GlassCard variant="elevated" padding="p-6 sm:p-8" className="space-y-4 rounded-3xl">
          <UploadZone
            onFileSelect={handleUpload}
            accept=".pdf"
            maxSizeMB={10}
            label="Upload PDF Document to Start Chat"
            hint="Only text-searchable PDFs accepted (Max 10MB)"
          />

          {loadingUpload && (
            <div className="flex items-center justify-center gap-2 py-4 text-xs sm:text-sm font-semibold text-accent">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Extracting pages and building search index...</span>
            </div>
          )}

          {uploadError && <Alert variant="error">{uploadError}</Alert>}
        </GlassCard>
      ) : (
        <GlassCard variant="elevated" padding="p-0" className="flex flex-col overflow-hidden rounded-3xl min-h-[540px]">
          {/* DOCUMENT BAR */}
          <div className="px-5 py-3 border-b border-line bg-paper flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="font-bold text-ink truncate">{session.filename}</span>
              <Badge tone="emerald">{session.page_count} pages</Badge>
            </div>
            <AiDisclaimer />
          </div>

          {/* MESSAGES LIST */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[520px]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-xl bg-accent-soft border border-line text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-xl rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-accent text-on-accent rounded-tr-sm shadow-brand'
                      : msg.isError
                      ? 'bg-accent-soft border border-accent text-ink rounded-tl-sm'
                      : 'glass-subtle text-ink rounded-tl-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-line flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-semibold text-muted">Cited Pages:</span>
                      {msg.citations.map((p) => (
                        <Badge key={p} tone="emerald" className="font-mono">
                          Page {p}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-accent-soft border border-line text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {loadingAnswer && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-accent-soft border border-line text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="glass-subtle p-3.5 rounded-2xl rounded-tl-sm flex items-center gap-2 text-xs text-muted">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
                  <span>Searching document excerpts &amp; composing cited answer...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* INPUT FORM */}
          <form
            onSubmit={handleAsk}
            className="p-4 border-t border-line bg-paper"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a factual question about this PDF..."
                disabled={loadingAnswer}
                className="w-full glass-input rounded-xl pl-4 pr-12 py-3 text-sm"
              />
              <button
                type="submit"
                disabled={!question.trim() || loadingAnswer}
                aria-label="Send question"
                className="absolute right-2 p-2 rounded-lg bg-accent text-on-accent hover:opacity-90 disabled:opacity-40 transition-all shadow-glass-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </GlassCard>
      )}
    </AppShell>
  );
};
