import React, { useState } from 'react';
import { Bot, Send } from 'lucide-react';
import { queryReportAssistant } from '../services/api';

export default function ReportAssistantPanel({ opportunity }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Ask me about the startup budget, profit projections, or 30-day launch plan for "${
        opportunity?.title || 'this opportunity'
      }".`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    'How can I lower startup costs?',
    'Explain monthly profit & break-even',
    'What are the first 30-day steps?',
  ];

  const handleAsk = async (qText) => {
    const queryStr = (qText || question).trim();
    if (!queryStr || !opportunity) return;

    setMessages((prev) => [...prev, { role: 'user', text: queryStr }]);
    setQuestion('');
    setIsLoading(true);

    try {
      const res = await queryReportAssistant(queryStr, opportunity);
      setMessages((prev) => [...prev, { role: 'assistant', text: res.answer }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: `Unable to process query: ${err.message}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="soft-panel p-5 flex flex-col gap-3.5 no-print">
      <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-color)]">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Bot className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Report Assistant</h3>
          <p className="text-[11px] text-[var(--text-muted)]">Ask questions about this report</p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5">
        {quickPrompts.map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => handleAsk(qp)}
            className="text-[11px] px-2.5 py-1 rounded-full btn-pastel-secondary cursor-pointer"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
              m.role === 'user'
                ? 'ml-6 text-[var(--text-primary)]'
                : 'mr-2 soft-subpanel text-[var(--text-secondary)]'
            }`}
            style={
              m.role === 'user'
                ? {
                    backgroundColor: 'var(--accent-primary-soft)',
                    border: '1px solid var(--border-hover)',
                  }
                : undefined
            }
          >
            {m.text}
          </div>
        ))}
        {isLoading && (
          <div className="text-xs text-[var(--accent-primary)] px-2">Thinking...</div>
        )}
      </div>

      {/* Ask Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(question);
        }}
        className="flex gap-2 pt-2 border-t border-[var(--border-color)]"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about budget, risks, or steps..."
          className="soft-input flex-1 px-3 py-2 rounded-xl text-xs"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="btn-pastel-primary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Ask</span>
        </button>
      </form>
    </div>
  );
}
