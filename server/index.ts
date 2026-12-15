import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { z } from 'zod';
import { sendEnquiryEmail, generateEnquiryEmail } from '../src/lib/email';
import { chatCompletion } from '../src/lib/ai';

config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/*--------------------------------------------------------------
  Rate limiting (in-memory, per IP + endpoint)
--------------------------------------------------------------*/
const rateMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT_MS = 60_000;
const CONTACT_MAX = 5;
const INVITE_MAX = 10;
const CHAT_MAX = 10;

function rateLimit(endpoint: string, max: number) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip ?? 'unknown';
    const key = `${ip}:${endpoint}`;
    const now = Date.now();
    const entry = rateMap.get(key);
    if (!entry || now > entry.reset) {
      rateMap.set(key, { count: 1, reset: now + RATE_LIMIT_MS });
      return next();
    }
    if (entry.count >= max) {
      return res.status(429).json({ ok: false, error: 'Too many requests. Try again later.' });
    }
    entry.count += 1;
    next();
  };
}

/*--------------------------------------------------------------
  Auth helpers (server-side identity, never trusted from client)
--------------------------------------------------------------*/
type Authed = { userId: string; email: string | null; role: string | null };

async function requireAuth(req: express.Request): Promise<Authed | null> {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return null;
  const token = header.slice(7);
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('role')
    .eq('id', user.id)
    .single();
  return { userId: user.id, email: user.email, role: profile?.role ?? null };
}

function requireRole(allowed: string[]) {
  return async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authed = await requireAuth(req);
    if (!authed) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    if (!allowed.includes(authed.role)) {
      return res.status(403).json({ ok: false, error: 'Forbidden' });
    }
    (req as any).authed = authed;
    next();
  };
}

/*--------------------------------------------------------------
  Knowledge grounding — published, admin-approved content only.
  Server-side fetch so private data never reaches the browser.
--------------------------------------------------------------*/
async function buildSystemPrompt(): Promise<string> {
  const base =
    'You are Kallazhagar AI Assistant, a helpful digital assistant for Kallazhagar Technologies. ' +
    'Answer only using the published company knowledge below. Be concise, honest, and helpful. ' +
    'Never invent prices, guarantees, timelines, staff, clients, certifications, or results. ' +
    'If the answer is not in the knowledge below, say you do not have that information and suggest ' +
    'the visitor use the contact form. ' +
    'If the visitor wants a quote, project discussion, or to speak with the team, direct them to ' +
    'the contact form on the website.';

  let knowledge = '\n\nPublished company knowledge:';
  try {
    const [services, projects, posts] = await Promise.all([
      supabase.from('services').select('title, summary, slug').eq('published', true).limit(20),
      supabase.from('portfolio_projects').select('title, summary, category').eq('published', true).limit(20),
      supabase.from('blog_posts').select('title, excerpt, slug').eq('published', true).limit(20),
    ]);

    if (services.data && services.data.length) {
      knowledge += '\nServices: ' + services.data.map(s => `- ${s.title}: ${s.summary}`).join(' ');
    }
    if (projects.data && projects.data.length) {
      knowledge += '\nPortfolio projects: ' + projects.data.map(p => `- ${p.title} (${p.category}): ${p.summary}`).join(' ');
    }
    if (posts.data && posts.data.length) {
      knowledge += '\nBlog articles: ' + posts.data.map(p => `- ${p.title}: ${p.excerpt}`).join(' ');
    }
  } catch {
    knowledge += '\n(Unable to load published content.)';
  }

  knowledge +=
    '\n\nRules: (1) Ground every factual claim in the knowledge above. (2) Do not share private ' +
    'enquiries, internal notes, draft content, or credentials. (3) Do not perform actions on behalf ' +
    'of the visitor except suggesting the contact form. (4) When unsure, say so and offer the contact form.';

  return base + knowledge;
}

/*--------------------------------------------------------------
  Schemas
--------------------------------------------------------------*/
const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email(),
  company: z.string().trim().max(100).optional().nullable(),
  phone: z.string().trim().max(50).optional().nullable(),
  service: z.enum([
    'Website Design & Development',
    'Custom Web Applications',
    'AI & Business Automation',
    'UI/UX & Product Design',
    'E-commerce & Digital Platforms',
    'SEO & Digital Growth',
  ]),
  budget: z.string().trim().max(100).optional().nullable(),
  description: z.string().trim().min(10).max(2000),
  preferred_contact_method: z.enum(['Email', 'Phone', 'WhatsApp']),
  attribution: z.record(z.string()).optional(),
});

const inviteSchema = z.object({
  email: z.string().trim().email(),
  role: z.enum(['owner', 'administrator', 'editor', 'sales']).default('editor'),
});

const statusUpdateSchema = z.object({
  status: z.enum(['new', 'reviewing', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'spam', 'archived']),
  internal_notes: z.string().trim().max(2000).optional(),
});

app.post(
  '/api/contact',
  rateLimit('/api/contact', CONTACT_MAX),
  async (req, res) => {
    let parsed;
    try {
      parsed = contactSchema.parse(req.body);
    } catch (err: any) {
      return res.status(400).json({ ok: false, error: err.errors?.[0]?.message ?? 'Invalid submission' });
    }

    const {
      name, email, company, phone, service, budget,
      description, preferred_contact_method, attribution = {}
    } = parsed;

    // Duplicate-submit protection: same email + same description within 1 hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: recent } = await supabase
      .from('enquiries')
      .select('id')
      .eq('email', email)
      .eq('description', description)
      .gte('created_at', oneHourAgo)
      .limit(1);
    if (recent && recent.length > 0) {
      return res.status(409).json({ ok: false, error: 'Duplicate submission. Your enquiry is already recorded.' });
    }

    // Persist enquiry first — email is never a condition for saving
    const { data: enquiry, error: enquiryError } = await supabase
      .from('enquiries')
      .insert({
        name, email, company: company ?? null, phone: phone ?? null, service,
        budget: budget ?? null, description, preferred_contact_method,
      })
      .select('id, created_at')
      .single();

    if (enquiryError || !enquiry) {
      return res.status(500).json({ ok: false, error: 'Could not save your enquiry. Please try again.' });
    }

    // Lead attribution (first-touch): landing page, referrer, UTM tags
    await supabase.from('lead_attribution').insert({
      enquiry_id: enquiry.id,
      landing_page: attribution.landing_page ?? '/contact',
      referrer_url: attribution.referrer_url ?? null,
      utm_source: attribution.utm_source ?? null,
      utm_medium: attribution.utm_medium ?? null,
      utm_campaign: attribution.utm_campaign ?? null,
      utm_content: attribution.utm_content ?? null,
      utm_term: attribution.utm_term ?? null,
    });

    // Best-effort email notification — never blocks enquiry persistence
    try {
      const { html, text, subject } = generateEnquiryEmail({
        name, email, company, phone, service, budget,
        description, preferred_contact_method,
      });
      const emailRes = await sendEnquiryEmail({
        to: process.env.RESEND_TO || 'kallatech23@gmail.com',
        subject,
        html,
        text,
      });
      if (!emailRes.ok) {
        console.warn('[Contact] Email send failed (enquiry saved):', emailRes.error);
      }
    } catch (emailErr) {
      console.warn('[Contact] Email send exception (enquiry saved):', emailErr);
    }

    return res.json({ ok: true, id: enquiry.id });
  }
);

app.get('/api/ai/status', (req, res) => {
  res.json({
    configured: !!process.env.AI_API_KEY && !!process.env.AI_BASE_URL,
    enabled: process.env.AI_ENABLED !== 'false',
  });
});

app.post(
  '/api/chat',
  rateLimit('/api/chat', CHAT_MAX),
  async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ ok: false, error: 'message required' });
      }

      const enabled = process.env.AI_ENABLED !== 'false';
      const configured = !!process.env.AI_API_KEY && !!process.env.AI_BASE_URL;

      if (!enabled || !configured) {
        return res.json({
          ok: false,
          fallback: true,
          reply: "I'm not fully configured yet. You can still reach our team via the contact form, email, phone or WhatsApp.",
        });
      }

      const systemPrompt = await buildSystemPrompt();
      const result = await chatCompletion({
        messages: [{ role: 'user', content: message }],
        system: systemPrompt,
        timeoutMs: 15_000,
      });

      if (!result.ok) {
        return res.json({
          ok: false,
          fallback: true,
          reply: "Sorry, I'm having trouble right now. Please use the contact form or email us directly.",
        });
      }

      return res.json({ ok: true, reply: result.content });
    } catch (err: any) {
      return res.json({
        ok: false,
        fallback: true,
        reply: "I'm unavailable right now. Please use the contact form, email, phone or WhatsApp to reach us.",
      });
    }
  }
);

app.get('/api/auth/role', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ role: null });
    }
    const token = authHeader.slice(7);
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return res.status(401).json({ role: null });
    }
    const { data, error } = await supabase
      .from('admin_profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    if (error) {
      return res.json({ role: null });
    }
    res.json({ role: (data as any)?.role ?? null });
  } catch {
    res.json({ role: null });
  }
});

// Invite-only admin provisioning — owner/administrator only
app.post(
  '/api/auth/invite',
  rateLimit('/api/auth/invite', INVITE_MAX),
  requireRole(['owner', 'administrator']),
  async (req, res) => {
    let parsed;
    try {
      parsed = inviteSchema.parse(req.body);
    } catch (err: any) {
      return res.status(400).json({ ok: false, error: err.errors?.[0]?.message ?? 'Invalid invite' });
    }

    const { email, role } = parsed;
    const authed = (req as any).authed as Authed;
    if (email === authed.email) {
      return res.status(400).json({ ok: false, error: 'Cannot invite yourself' });
    }

    const { data: created, error: createError } = await supabase.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: { full_name: email },
    });
    if (createError || !created?.user) {
      return res.status(400).json({ ok: false, error: createError?.message ?? 'Could not create invitee account' });
    }

    const { error: profileError } = await supabase.from('admin_profiles').insert({
      id: created.user.id,
      role,
      full_name: email,
    });
    if (profileError) {
      await supabase.auth.admin.deleteUser(created.user.id).catch(() => {});
      return res.status(500).json({ ok: false, error: 'Could not create admin profile' });
    }

    return res.json({ ok: true, id: created.user.id, role });
  }
);

// Admin enquiry list with filters + pagination — authenticated admins only
app.get(
  '/api/enquiries',
  requireRole(['owner', 'administrator', 'editor', 'sales']),
  async (req, res) => {
    const { status, search, date_from, date_to, page = '1', page_size = '20' } = req.query;
    const pageNum = Math.max(parseInt(String(page), 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(String(page_size), 10) || 20, 1), 100);
    const from = (pageNum - 1) * pageSize;
    const to = from + pageSize - 1;

    let q = supabase
      .from('enquiries')
      .select('*, lead_attribution(*)', { count: 'exact' })
      .order('created_at', { ascending: false });

    if (status) q = q.eq('status', String(status));
    if (date_from) q = q.gte('created_at', String(date_from));
    if (date_to) q = q.lte('created_at', String(date_to));
    if (search) {
      const s = String(search);
      q = q.or(`name.ilike.%${s}%,email.ilike.%${s}%,company.ilike.%${s}%`);
    }

    const { data, error, count } = await q.range(from, to);
    if (error) return res.status(500).json({ ok: false, error: 'Could not load enquiries' });

    return res.json({
      ok: true,
      items: data ?? [],
      total: count ?? 0,
      page: pageNum,
      page_size: pageSize,
    });
  }
);

// Admin enquiry detail update: status + internal notes — authenticated admins only
app.patch(
  '/api/enquiries/:id',
  requireRole(['owner', 'administrator', 'editor', 'sales']),
  async (req, res) => {
    let parsed;
    try {
      parsed = statusUpdateSchema.parse(req.body);
    } catch (err: any) {
      return res.status(400).json({ ok: false, error: err.errors?.[0]?.message ?? 'Invalid update' });
    }

    const { status, internal_notes } = parsed;
    const { data, error } = await supabase
      .from('enquiries')
      .update({ status, internal_notes: internal_notes ?? null })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !data) return res.status(404).json({ ok: false, error: 'Enquiry not found' });

    return res.json({ ok: true, enquiry: data });
  }
);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API server listening on ${port}`));