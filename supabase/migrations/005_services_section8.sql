-- Kallazhagar Technologies — Phase 08 Service detail sections
-- Adds Section 8 fields to services and seeds the six service offerings.
-- Apply only to a non-production (development/staging) Supabase project.

alter table services
  add column if not exists challenges text[],
  add column if not exists scope_of_work text,
  add column if not exists development_process text[],
  add column if not exists relevant_projects text[],
  add column if not exists faqs jsonb;

-- Seed the six service offerings with full Section 8 content.
insert into services (
  id, title, slug, summary, content, icon, display_order, published,
  challenges, scope_of_work, development_process, relevant_projects, faqs,
  seo_title, seo_description, published_at
) values
  (
    '44444444-4444-4444-4444-444444444401',
    'Website Design & Development',
    'website-design-development',
    'Corporate websites, business websites, landing pages and custom digital experiences.',
    'We design and build responsive websites that present your business clearly and convert visitors into enquiries.',
    'Globe',
    1, true,
    ARRAY['Outdated or missing online presence', 'Site not mobile-friendly', 'Weak enquiry conversion'],
    'Discovery, UX design, responsive development, content integration, launch and handover.',
    ARRAY['Requirements and sitemap', 'Wireframe and visual design', 'Frontend development', 'CMS setup and content', 'Testing and launch'],
    ARRAY['kallazhagar-industries'],
    '[
      {"q":"How long does a website take?","a":"Typically 4–8 weeks depending on scope and content readiness."},
      {"q":"Is the site mobile-friendly?","a":"Yes. Every site we build is responsive by default."},
      {"q":"Can we update content ourselves?","a":"Yes. We hand over a CMS so your team can edit pages without code."}
    ]'::jsonb,
    'Website Design & Development | Kallazhagar Technologies',
    'Corporate websites, business websites, landing pages and custom digital experiences built responsively.',
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444402',
    'Custom Web Applications',
    'custom-web-applications',
    'Business management systems, custom dashboards, internal business applications and workflow platforms.',
    'We build custom web applications shaped around your workflows, not off-the-shelf compromises.',
    'Code2',
    2, true,
    ARRAY['Manual processes slowing operations', 'No central dashboard for teams', 'Existing tools do not talk to each other'],
    'Requirement analysis, data modelling, API design, frontend build, integration, deployment and training.',
    ARRAY['Stakeholder interviews', 'Data and workflow modelling', 'Application development', 'System integration', 'User acceptance testing', 'Launch and training'],
    ARRAY['kallazhagar-billing-management'],
    '[
      {"q":"Do you integrate with our existing tools?","a":"Yes. We connect to your current software via APIs where available."},
      {"q":"Who owns the code?","a":"You do. We hand over the full codebase and documentation."}
    ]'::jsonb,
    'Custom Web Applications | Kallazhagar Technologies',
    'Business management systems, custom dashboards, internal applications and workflow platforms built around your operations.',
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444403',
    'AI & Business Automation',
    'ai-business-automation',
    'AI-powered assistants, intelligent chatbots, workflow automation and business process automation.',
    'We layer AI assistants, chatbots and automation into your operations to reduce repetitive manual work.',
    'Cpu',
    3, true,
    ARRAY['Repetitive manual data entry', 'Slow customer response times', 'No intelligent process routing'],
    'Process audit, automation opportunity mapping, assistant/chatbot build, integration, testing and rollout.',
    ARRAY['Process audit', 'Opportunity mapping', 'Assistant and chatbot development', 'System integration', 'Testing and rollout'],
    ARRAY['kalla-motors'],
    '[
      {"q":"Can AI replace our team?","a":"No. We build assistants that support your team, not replace them."},
      {"q":"Is our data safe?","a":"Yes. We never send your data to unvetted models and respect your retention policy."}
    ]'::jsonb,
    'AI & Business Automation | Kallazhagar Technologies',
    'AI assistants, intelligent chatbots and workflow automation for business process automation.',
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444404',
    'UI/UX & Product Design',
    'ui-ux-product-design',
    'Product interface design, user experience optimization, design systems and interactive product development.',
    'We design interfaces built for real people, with usability and accessibility from day one.',
    'Layers',
    4, true,
    ARRAY['Confusing user flows', 'No consistent design system', 'Poor accessibility'],
    'User research, journey mapping, wireframing, visual design, design system, prototyping and handoff.',
    ARRAY['User research', 'Journey mapping', 'Wireframing', 'Visual design', 'Design system', 'Prototype and handoff'],
    ARRAY[]::text[],
    '[
      {"q":"Do you provide a design system?","a":"Yes. We deliver a reusable component and token library."},
      {"q":"Is accessibility included?","a":"Yes. Accessibility is part of every design we produce."}
    ]'::jsonb,
    'UI/UX & Product Design | Kallazhagar Technologies',
    'Product interface design, UX optimization, design systems and interactive product development.',
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444405',
    'E-commerce & Digital Platforms',
    'ecommerce-digital-platforms',
    'E-commerce websites, online ordering platforms, product management systems and digital commerce experiences.',
    'We build online stores and ordering platforms that let you sell and manage products digitally.',
    'Cloud',
    5, true,
    ARRAY['No online sales channel', 'Manual order taking', 'No product catalogue online'],
    'Platform selection, catalogue setup, payment integration, checkout flow, launch and support.',
    ARRAY['Platform selection', 'Product catalogue setup', 'Payment integration', 'Checkout flow', 'Launch and support'],
    ARRAY[]::text[],
    '[
      {"q":"Which payment gateways do you support?","a":"Stripe, Razorpay and other common gateways depending on your region."},
      {"q":"Can we manage inventory ourselves?","a":"Yes. You get an admin panel to manage products and orders."}
    ]'::jsonb,
    'E-commerce & Digital Platforms | Kallazhagar Technologies',
    'E-commerce websites, online ordering platforms and product management systems.',
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444406',
    'SEO & Digital Growth',
    'seo-digital-growth',
    'Technical SEO, website performance optimization, search engine visibility and conversion optimization.',
    'We improve your search visibility and site performance so more of the right people find you.',
    'BarChart3',
    6, true,
    ARRAY['Low search visibility', 'Slow site performance', 'Poor conversion from traffic'],
    'SEO audit, keyword strategy, technical fixes, content optimisation, performance tuning and reporting.',
    ARRAY['SEO audit', 'Keyword strategy', 'Technical fixes', 'Content optimisation', 'Performance tuning', 'Reporting'],
    ARRAY[]::text[],
    '[
      {"q":"How soon will we rank?","a":"SEO is a medium-term effort; meaningful movement usually takes 3–6 months."},
      {"q":"Do you guarantee rankings?","a":"No. We improve visibility and performance; no one can guarantee rankings."}
    ]'::jsonb,
    'SEO & Digital Growth | Kallazhagar Technologies',
    'Technical SEO, performance optimization, search visibility and conversion optimization.',
    now()
  )
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  content = excluded.content,
  icon = excluded.icon,
  challenges = excluded.challenges,
  scope_of_work = excluded.scope_of_work,
  development_process = excluded.development_process,
  relevant_projects = excluded.relevant_projects,
  faqs = excluded.faqs,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  updated_at = now();
