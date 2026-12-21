import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Send, Mail, Phone, CheckCircle } from 'lucide-react';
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

const SESSION_KEY = 'kallazhagar_chat_session';
const LEAD_KEY = 'kallazhagar_chat_lead';

type LeadStep = 'none' | 'name' | 'business' | 'requirement' | 'service' | 'contact' | 'method' | 'done';

type QualifiedLead = {
  name?: string;
  business?: string;
  requirement?: string;
  service?: string;
  contact?: string;
  method?: string;
};

function getSessionId(): string {
  let sid = localStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = `chat_${crypto.randomUUID()}`;
    localStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

function saveLead(lead: QualifiedLead) {
  try {
    localStorage.setItem(LEAD_KEY, JSON.stringify(lead));
  } catch {}
}

const LEAD_QUESTIONS: Record<Exclude<LeadStep, 'none' | 'done'>, { key: keyof QualifiedLead; question: string }> = {
  name: { key: 'name', question: "What's your name?" },
  business: { key: 'business', question: 'What is your business or company name?' },
  requirement: { key: 'requirement', question: 'What project or requirement can we help with?' },
  service: { key: 'service', question: 'Which service interests you most?' },
  contact: { key: 'contact', question: 'What is your preferred contact email or phone?' },
  method: { key: 'method', question: 'How would you like us to follow up — Email, Phone, or WhatsApp?' },
};

const LEAD_STEP_ORDER: LeadStep[] = ['name', 'business', 'requirement', 'service', 'contact', 'method'];

export default function ChatWidget() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; enabled: boolean } | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [leadQualifying, setLeadQualifying] = useState(false);
  const [leadStep, setLeadStep] = useState<LeadStep>('none');
  const [qualifiedData, setQualifiedData] = useState<QualifiedLead>({});
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sid = getSessionId();
    setSessionId(sid);
    setMessages([{ role: 'assistant', content: GREETING }]);
    fetch('/api/ai/status')
      .then((r) => r.json())
      .then((d) => setAiStatus({ configured: d.configured ?? false, enabled: d.enabled ?? false }))
      .catch(() => setAiStatus({ configured: false, enabled: false }));

    if (sid) {
      fetch('/api/chat/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sid }),
      }).catch(() => {});
    }
  }, []);

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLeadAnswer = (answer: string) => {
    const current = leadStep as 'name' | 'business' | 'requirement' | 'service' | 'contact' | 'method';
    const q = LEAD_QUESTIONS[current];
    const next = LEAD_STEP_ORDER[LEAD_STEP_ORDER.indexOf(current) + 1];

    setQualifiedData((d) => ({ ...d, [q.key]: answer.trim() }));
    saveLead({ ...qualifiedData, [q.key]: answer.trim() });

    if (!next) {
      setLeadStep('done');
      setLeadQualifying(false);
      setLeadSubmitted(true);
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: 'Thank you. I have your details — our team will follow up shortly via your preferred method.' },
      ]);
      submitLead(qualifiedData);
      return;
    }

    setLeadStep(next);
    setMessages((m) => [
      ...m,
      { role: 'assistant', content: LEAD_QUESTIONS[next as 'name' | 'business' | 'requirement' | 'service' | 'contact' | 'method'].question },
    ]);
  };

  const submitLead = async (lead: QualifiedLead) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lead.name,
          email: lead.contact,
          company: lead.business,
          phone: '',
          service: lead.service || 'Not specified',
          budget: '',
          description: lead.requirement,
          preferred_contact_method: lead.method || 'Email',
          attribution: {},
        }),
      });
      await res.json().catch(() => {});
    } catch {}
  };

  const submitMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setSending(true);
    setMessages((m) => [...m, { role: 'user', content: userMsg }]);

    if (sessionId) {
      fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation_id: sessionId, role: 'user', content: userMsg }),
      }).catch(() => {});
    }

    const lower = userMsg.toLowerCase();
    const wantsContact = /talk to (your )?team|get a quote|start a project|contact us|hire you/i.test(lower);
    if (wantsContact && !leadQualifying && !leadSubmitted) {
      setSending(false);
      setMessages((m) => [...m, { role: 'assistant', content: 'I can help with that. Let me collect a few details so our team can reach you.' }]);
      setLeadQualifying(true);
      setLeadStep('name');
      setMessages((m) => [...m, { role: 'assistant', content: LEAD_QUESTIONS.name.question }]);
      return;
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.reply) {
        setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
        if (sessionId) {
          fetch('/api/chat/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversation_id: sessionId, role: 'assistant', content: data.reply }),
          }).catch(() => {});
        }
      } else if (data.fallback) {
        setMessages((m) => [
          ...m,
          { role: 'assistant', content: 'I’m not fully configured yet. You can still reach our team via the contact form, email, phone or WhatsApp.' },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          { role: 'assistant', content: 'Sorry, something went wrong. Please try the contact form instead.' },
        ]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: "I'm unavailable right now. Please use the contact form, email, phone or WhatsApp to reach us." },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleQuick = (text: string) => {
    setInput(text);
    submitMessage();
  };

  const openContact = () => {
    setOpen(false);
    navigate('/contact');
  };

  const aiEnabled = aiStatus?.enabled ?? false;
  const aiConfigured = aiStatus?.configured ?? false;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-[30px] right-[24px] z-[60] w-12 h-12 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-lg hover:bg-indigo-600 transition-all active:scale-95"
        aria-label="Open chat assistant"
      >
        <MessageCircle size={20} />
      </button>
      {open && (
        <div className="fixed bottom-[24px] right-[24px] z-[60] w-80 h-[90vh] flex flex-col bg-card border border-border rounded-2xl shadow-elevation-4 overflow-hidden">
          <div className="bg-accent text-on-accent p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle size={18} className="text-cyan-400" />
              <span className="font-semibold">Kallazhagar AI Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-on-accent/70 hover:text-on-accent">✕</button>
          </div>

          <div className="px-4 py-2 border-b border-border">
            <p className="text-[10px] text-slate-500 leading-relaxed">
              You are chatting with an AI assistant. Conversations may be stored to improve our service. Do not share sensitive personal information.
            </p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${m.role === 'user' ? 'ml-auto bg-accent text-on-accent' : 'mr-auto bg-muted text-slate-900'}`}
              >
                {m.content}
              </div>
            ))}
            {!aiEnabled && (
              <div className="text-[10px] text-slate-500 italic">AI assistant disabled. Use the contact form to reach us.</div>
            )}
            {aiEnabled && aiConfigured === false && (
              <div className="text-[10px] text-slate-500 italic">AI assistant running in FAQ/contact fallback mode.</div>
            )}
            {leadSubmitted && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-green-900">
                <CheckCircle size={16} />
                <span className="text-xs font-medium">Lead submitted — we will follow up shortly.</span>
              </div>
            )}
          </div>
          <div className="p-3 border-t border-border">
            {leadQualifying && !leadSubmitted ? (
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-semibold text-accent uppercase tracking-wider mb-1">Tell us about your project</span>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLeadAnswer(input.trim())}
                  placeholder={(LEAD_QUESTIONS[leadStep as 'name' | 'business' | 'requirement' | 'service' | 'contact' | 'method'] as { question: string })?.question}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:border-ring focus:ring-1 focus:ring-ring outline-none text-sm disabled:opacity-60"
                  disabled={sending}
                />
                <button onClick={() => handleLeadAnswer(input.trim())} disabled={sending || !input.trim()} className="w-full bg-accent hover:bg-indigo-600 disabled:opacity-60 text-on-accent px-4 py-2 rounded-lg font-medium transition">
                  {sending ? 'Sending…' : 'Next'}
                </button>
                <button onClick={() => { setLeadQualifying(false); setLeadStep('none'); setMessages((m) => [...m, { role: 'assistant', content: 'No problem. You can still use the contact form anytime.' }]); }} className="w-full text-sm text-slate-500 hover:text-accent transition py-1">Skip</button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submitMessage()} placeholder="Type your question…" className="flex-1 px-4 py-2 rounded-lg border border-border focus:border-ring focus:ring-1 focus:ring-ring outline-none text-sm disabled:opacity-60" disabled={sending || !aiEnabled} />
                  <button onClick={submitMessage} disabled={sending || !input.trim() || !aiEnabled} className="bg-accent hover:bg-indigo-600 disabled:opacity-60 text-on-accent px-4 rounded-lg transition text-sm disabled:cursor-not-allowed"><Send size={16}/></button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {QUICK_ACTIONS.map((a) => (
                    <button key={a} onClick={() => handleQuick(a)} disabled={!aiEnabled || leadQualifying} className="text-[0.7rem] px-3 py-1.5 rounded border border-border bg-card text-slate-600 hover:bg-accent/5 hover:text-accent transition disabled:opacity-50 disabled:cursor-not-allowed">{a}</button>
                  ))}
                  <button onClick={openContact} disabled={leadQualifying} className="text-[0.7rem] px-3 py-1.5 rounded border border-accent bg-accent/10 text-accent hover:bg-accent hover:text-on-accent transition disabled:opacity-50 disabled:cursor-not-allowed">Get a Quote</button>
                </div>
              </>
            )}
            <div className="mt-2 flex flex-nowrap gap-2 whitespace-nowrap text-[7.6px] text-slate-400">
              <span>Contact us:</span>
              <div className="flex items-center gap-1"><Mail size={10} /> kallatech23@gmail.com</div>
              <div className="flex items-center gap-1"><Phone size={10} /> 6383713932</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
