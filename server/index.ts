import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';

config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, company, service, description, preferred_contact_method } = req.body;
    const { data: enquiry, error: enquiryError } = await supabase
      .from('enquiries')
      .insert({
        name, email, company, service, description, preferred_contact_method,
      })
      .select('id')
      .single();
    if (enquiryError) throw enquiryError;
    await supabase.from('lead_attribution').insert({
      enquiry_id: enquiry.id,
      landing_page: '/contact',
      referrer_url: null,
      utm_source: null,
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/ai/status', (req, res) => {
  res.json({ configured: !!process.env.AI_API_KEY && !!process.env.AI_BASE_URL });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ ok: false, error: 'message required' });

    const baseUrl = process.env.AI_BASE_URL;
    const apiKey = process.env.AI_API_KEY;
    if (!baseUrl || !apiKey) {
      return res.json({ ok: false, fallback: true, reply: "I'm not fully configured yet. You can still reach our team via the contact form, email, phone or WhatsApp." });
    }

    const aiRes = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL ?? 'omniroute',
        messages: [
          { role: 'system', content: 'You are Kallazhagar AI Assistant. Help visitors with services, portfolio, and project enquiries. Be concise, honest about limitations, and never invent pricing/timelines/guarantees. Escalate to contact form for leads.' },
          { role: 'user', content: message },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!aiRes.ok) {
      const text = await aiRes.text();
      return res.json({ ok: false, fallback: true, reply: "Sorry, I'm having trouble right now. Please use the contact form or email us directly." });
    }

    const data = await aiRes.json();
    const reply = data.choices?.[0]?.message?.content ?? "I couldn't generate a response. Please try again or use the contact form.";
    res.json({ ok: true, reply });
  } catch (err: any) {
    res.json({ ok: false, fallback: true, reply: "I'm unavailable right now. Please use the contact form, email, phone or WhatsApp to reach us." });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, company, service, description, preferred_contact_method } = req.body;
    const { data: enquiry, error: enquiryError } = await supabase
      .from('enquiries')
      .insert({
        name, email, company, service, description, preferred_contact_method,
      })
      .select('id')
      .single();
    if (enquiryError) throw enquiryError;
    await supabase.from('lead_attribution').insert({
      enquiry_id: enquiry.id,
      landing_page: '/contact',
      referrer_url: null,
      utm_source: null,
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API server listening on ${port}`));
