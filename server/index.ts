import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { sendEnquiryEmail, generateEnquiryEmail } from '../src/lib/email';
import { chatCompletion } from '../src/lib/ai';
import { contactSchema, inviteSchema, statusUpdateSchema } from '../src/lib/validations/contact';

config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

/*--------------------------------------------------------------
  Security headers
--------------------------------------------------------------*/
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self' http://localhost:3001 https://api.resend.com; " +
    "frame-ancestors 'none';"
  );
  next();
});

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

// In-flight auth lookups keyed by token — same token hitting multiple endpoints (e.g.
// page load + role fetch) resolves once instead of N roundtrips.
const authInFlight = new Map<string, Promise<Authed | null>>();
const AUTH_CACHE_MS = 60_000;
const authCache = new Map<string, { at: number; value: Authed | null }>();

async function resolveAuthed(token: string): Promise<Authed | null> {
  const cached = authCache.get(token);
  if (cached && Date.now() - cached.at < AUTH_CACHE_MS) return cached.value;

  let p = authInFlight.get(token);
  if (!p) {
    p = (async () => {
      const { data: { user }, error } = await supabase.auth.getUser(token);
      if (error || !user) return null;
      const { data: profile } = await supabase
        .from('admin_profiles')
        .select('role')
        .eq('id', user.id)
        .single();
      return { userId: user.id, email: user.email ?? null, role: profile?.role ?? null } as Authed;
    })();
    authInFlight.set(token, p);
    p.finally(() => authInFlight.delete(token));
  }
  try {
    const value = await p;
    authCache.set(token, { at: Date.now(), value });
    return value;
  } catch {
    return null;
  }
}

async function requireAuth(req: express.Request): Promise<Authed | null> {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return null;
  const token = header.slice(7);
  return resolveAuthed(token);
}

function requireRole(allowed: string[]) {
  return async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authed = await requireAuth(req);
    if (!authed) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    if (!allowed.includes(authed.role ?? '')) {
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
// Validation schemas imported from shared module (src/lib/validations/contact)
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
        name,
        email,
        company: company ?? null,
        phone: phone ?? null,
        service,
        budget: budget ?? null,
        description,
        preferred_contact_method,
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

app.get('/api/ai/status', (_req, res) => {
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

/*--------------------------------------------------------------
  Sitemap — published public URLs only
--------------------------------------------------------------*/
const SITE_URL = process.env.SITE_URL || 'http://localhost:5173';

function urlset(urls: { loc: string; lastmod?: string; changefreq?: string; priority?: number }[]): string {
  const items = urls
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : ''}${u.priority !== undefined ? `<priority>${u.priority}</priority>` : ''}</url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

app.get('/sitemap.xml', async (_req, res) => {
  try {
    const [services, projects, posts] = await Promise.all([
      supabase.from('services').select('slug, updated_at').eq('published', true),
      supabase.from('portfolio_projects').select('slug, updated_at').eq('published', true),
      supabase.from('blog_posts').select('slug, updated_at').eq('published', true),
    ]);

    const now = new Date().toISOString();
    const urls: { loc: string; lastmod?: string; changefreq?: string; priority?: number }[] = [
      { loc: `${SITE_URL}/`, lastmod: now, changefreq: 'weekly', priority: 1 },
      { loc: `${SITE_URL}/about`, lastmod: now, changefreq: 'monthly', priority: 0.8 },
      { loc: `${SITE_URL}/services`, lastmod: now, changefreq: 'weekly', priority: 0.9 },
      { loc: `${SITE_URL}/portfolio`, lastmod: now, changefreq: 'weekly', priority: 0.9 },
      { loc: `${SITE_URL}/blog`, lastmod: now, changefreq: 'weekly', priority: 0.8 },
      { loc: `${SITE_URL}/contact`, lastmod: now, changefreq: 'monthly', priority: 0.7 },
      { loc: `${SITE_URL}/privacy-policy`, lastmod: now, changefreq: 'yearly', priority: 0.5 },
      { loc: `${SITE_URL}/terms-and-conditions`, lastmod: now, changefreq: 'yearly', priority: 0.5 },
    ];

    (services.data ?? []).forEach((s) => {
      urls.push({ loc: `${SITE_URL}/services/${s.slug}`, lastmod: s.updated_at ?? now, changefreq: 'monthly', priority: 0.8 });
    });
    (projects.data ?? []).forEach((p) => {
      urls.push({ loc: `${SITE_URL}/portfolio/${p.slug}`, lastmod: p.updated_at ?? now, changefreq: 'monthly', priority: 0.8 });
    });
    (posts.data ?? []).forEach((p) => {
      urls.push({ loc: `${SITE_URL}/blog/${p.slug}`, lastmod: p.updated_at ?? now, changefreq: 'weekly', priority: 0.7 });
    });

    res.set('Content-Type', 'application/xml');
    res.send(urlset(urls));
  } catch {
    res.status(500).send('Sitemap unavailable');
  }
});

/*--------------------------------------------------------------
  Robots.txt
--------------------------------------------------------------*/
app.get('/robots.txt', (_req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send(
    `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
});

/*--------------------------------------------------------------
  Chat persistence — anonymous visitor conversations
--------------------------------------------------------------*/
app.post('/api/chat/conversations', async (req, res) => {
  try {
    const { session_id, visitor_name } = req.body;
    if (!session_id || typeof session_id !== 'string') {
      return res.status(400).json({ ok: false, error: 'session_id required' });
    }
    const { data, error } = await supabase
      .from('chat_conversations')
      .insert({ session_id, visitor_name: visitor_name ?? null })
      .select()
      .single();
    if (error) return res.status(500).json({ ok: false, error: 'Could not create conversation' });
    return res.json({ ok: true, conversation: data });
  } catch {
    return res.status(500).json({ ok: false, error: 'Could not create conversation' });
  }
});

app.post('/api/chat/messages', async (req, res) => {
  try {
    const { conversation_id, role, content } = req.body;
    if (!conversation_id || !role || !content) {
      return res.status(400).json({ ok: false, error: 'conversation_id, role and content required' });
    }
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({ conversation_id, role, content })
      .select()
      .single();
    if (error) return res.status(500).json({ ok: false, error: 'Could not save message' });
    return res.json({ ok: true, message: data });
  } catch {
    return res.status(500).json({ ok: false, error: 'Could not save message' });
  }
});

app.get('/api/auth/role', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ role: null });
    }
    const token = authHeader.slice(7);
    const authed = await resolveAuthed(token);
    if (!authed) return res.status(401).json({ role: null });
    res.json({ role: authed.role });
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

// Admin dashboard stats — authenticated admins only
app.get(
  '/api/admin/stats',
  requireRole(['owner', 'administrator', 'editor', 'sales']),
  async (_req, res) => {
    try {
      const [
        { data: enquiries, error: eErr },
        { data: services, error: sErr },
        { data: projects, error: pErr },
        { data: posts, error: poErr },
        { data: activity, error: aErr },
      ] = await Promise.all([
        supabase
          .from('enquiries')
          .select('id, name, email, service, status, created_at, lead_attribution(utm_source)')
          .order('created_at', { ascending: false }),
        supabase.from('services').select('published'),
        supabase.from('portfolio_projects').select('published'),
        supabase.from('blog_posts').select('published'),
        supabase.from('audit_logs').select('action, target_type, target_id, summary, created_at').order('created_at', { ascending: false }).limit(10),
      ]);

      if (eErr) return res.status(500).json({ ok: false, error: 'Could not load enquiries' });
      if (sErr) return res.status(500).json({ ok: false, error: 'Could not load services' });
      if (pErr) return res.status(500).json({ ok: false, error: 'Could not load projects' });
      if (poErr) return res.status(500).json({ ok: false, error: 'Could not load posts' });
      if (aErr) return res.status(500).json({ ok: false, error: 'Could not load activity' });

      const byStatus: Record<string, number> = {};
      const leadSources: Record<string, number> = {};
      const recentSubmissions = (enquiries ?? []).slice(0, 10).map((e: any) => ({
        id: e.id,
        name: e.name,
        email: e.email,
        service: e.service,
        status: e.status,
        created_at: e.created_at,
      }));

      for (const e of enquiries ?? []) {
        byStatus[e.status] = (byStatus[e.status] || 0) + 1;
        const src = e.lead_attribution?.[0]?.utm_source ?? 'direct';
        leadSources[src] = (leadSources[src] || 0) + 1;
      }

      const contentCounts = {
        services: {
          total: (services ?? []).length,
          published: (services ?? []).filter((s: any) => s.published).length,
          draft: (services ?? []).filter((s: any) => !s.published).length,
        },
        projects: {
          total: (projects ?? []).length,
          published: (projects ?? []).filter((p: any) => p.published).length,
          draft: (projects ?? []).filter((p: any) => !p.published).length,
        },
        posts: {
          total: (posts ?? []).length,
          published: (posts ?? []).filter((p: any) => p.published).length,
          draft: (posts ?? []).filter((p: any) => !p.published).length,
        },
      };

      return res.json({
        ok: true,
        timeRange: 'Last 30 days',
        enquiries_total: (enquiries ?? []).length,
        enquiries_by_status: byStatus,
        recent_submissions: recentSubmissions,
        lead_sources: leadSources,
        content_counts: contentCounts,
        recent_activity: (activity ?? []).map((a: any) => ({
          action: a.action,
          target_type: a.target_type,
          target_id: a.target_id,
          summary: a.summary,
          created_at: a.created_at,
        })),
      });
    } catch {
      return res.status(500).json({ ok: false, error: 'Could not load stats' });
    }
  }
);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API server listening on ${port}`));