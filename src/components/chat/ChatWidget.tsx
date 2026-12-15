import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Send, Mail, Phone } from 'lucide-react';
const GREETING =
  "Hello! Welcome to Kallazhagar Technologies. I'm your digital assistant. How can I help you move your business forward today?";

const QUICK_ACTIONS = [
  'I Need a Website',
  'I Need Custom Software',
  'I Want to Automate My Business',
  'I Need an AI Solution',
  'Show Me Your Portfolio',
  'Talk to Your Team',
];

export default function ChatWidget() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; enabled: boolean } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', content: GREETING }]);
    fetch('/api/ai/status')
      .then((r) => r.json())
      .then((d) => setAiStatus({ configured: d.configured ?? false, enabled: d.enabled ?? false }))
      .catch(() => setAiStatus({ configured: false, enabled: false }));
  }, []);

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setSending(true);
    setMessages((m) => [...m, { role: 'user', content: userMsg }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.reply) {
        setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
      } else if (data.fallback) {
        setMessages((m) => [
          ...m,
          {
            role: 'assistant',
            content:
              'I’m not fully configured yet. You can still reach our team via the contact form, email, phone or WhatsApp.',
          },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          {
            role: 'assistant',
            content: 'Sorry, something went wrong. Please try the contact form instead.',
          },
        ]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content:
            "I'm unavailable right now. Please use the contact form, email, phone or WhatsApp to reach us.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleQuick = (text: string) => {
    setInput(text);
    sendMessage();
  };

  const openContact = () => {
    setOpen(false);
    navigate('/contact');
  };

  const aiEnabled = aiStatus?.enabled ?? false;
  const aiConfigured = aiStatus?.configured ?? false;

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <button
        onClick={() => setOpen(true)}
        className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-3 shadow-lg transition"
        aria-label="Open chat assistant"
      >
        <MessageCircle size={20} />
      </button>
      {open && (
        <div className="fixed bottom-6 right-6 w-80 h-[90vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-navy text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle size={18} className="text-indigo-400" />
              <span className="font-semibold">Kallazhagar AI Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">✕</button>
          </div>

          {/* Privacy disclosure */}
          <div className="px-4 py-2 border-b border-slate-100">
            <p className="text-[10px] text-slate-500 leading-relaxed">
              You are chatting with an AI assistant. Conversations may be stored to improve our service.
              Do not share sensitive personal information.
            </p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] p-3 rounded-xl text-[0.85rem] leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-auto bg-indigo-600 text-white'
                    : 'mr-auto bg-slate-100 text-slate-900'
                }`}
              >
                {m.content}
              </div>
            ))}
            {!aiEnabled && (
              <div className="text-[10px] text-slate-500 italic">
                AI assistant disabled. Use the contact form to reach us.
              </div>
            )}
            {aiEnabled && aiConfigured === false && (
              <div className="text-[10px] text-slate-500 italic">
                AI assistant running in FAQ/contact fallback mode.
              </div>
            )}
          </div>
          <div className="p-3 border-t border-slate-200">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your question…"
                className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-sm disabled:opacity-60"
                disabled={sending || !aiEnabled}
              />
              <button
                onClick={sendMessage}
                disabled={sending || !input.trim() || !aiEnabled}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white px-4 rounded-lg transition text-sm disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {QUICK_ACTIONS.map((a) => (
                <button
                  key={a}
                  onClick={() => handleQuick(a)}
                  disabled={!aiEnabled}
                  className="text-[0.64rem] px-3 py-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {a}
                </button>
              ))}
              <button
                onClick={openContact}
                className="text-[0.64rem] px-3 py-1.5 rounded border border-indigo-500 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Get a Quote
              </button>
            </div>
            <div className="mt-2 flex flex-nowrap gap-2 whitespace-nowrap text-[7.6px] text-slate-400">
              <span>Contact us:</span>
              <div className="flex items-center gap-1">
                <Mail size={10} /> noreply@kallatech23@gmail.com
              </div>
              <div className="flex items-center gap-1">
                <Phone size={10} /> WhatsApp / phone
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
