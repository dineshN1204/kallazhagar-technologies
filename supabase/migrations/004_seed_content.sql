-- Kallazhagar Technologies — Phase 07 seed content
-- APPLY ONLY TO A NON-PRODUCTION (development/staging) Supabase project.
-- All values below are clearly identified editable placeholders.
-- The administrator MUST replace them with real, publicly verifiable information
-- from the actual project websites before publishing.
-- DO NOT treat these as factual claims about the companies.

-- Blog categories
insert into blog_categories (id, name, slug) values
  ('11111111-1111-1111-1111-111111111101', 'Web Development', 'web-development'),
  ('11111111-1111-1111-1111-111111111102', 'Artificial Intelligence', 'artificial-intelligence'),
  ('11111111-1111-1111-1111-111111111103', 'Business Automation', 'business-automation'),
  ('11111111-1111-1111-1111-111111111104', 'Digital Transformation', 'digital-transformation')
on conflict (id) do nothing;

-- Site settings placeholder
insert into site_settings (key, value) values
  ('contact', jsonb_build_object(
    'email', '[CONFIGURE] hello@kallazhagar.example',
    'phone', '[CONFIGURE] +91 98765 43210',
    'whatsapp', '[CONFIGURE] +91 98765 43210',
    'address', '[CONFIGURE] Business address'
  )),
  ('social', jsonb_build_object(
    'linkedin', '[CONFIGURE] https://linkedin.com/company/kallazhagar-technologies',
    'instagram', '[CONFIGURE] https://instagram.com/kallazhagartechnologies',
    'facebook', '[CONFIGURE] https://facebook.com/kallazhagartechnologies'
  )),
  ('footer_text', '"[CONFIGURE] © 2026 Kallazhagar Technologies. All rights reserved."'::jsonb)
on conflict (key) do update set value = excluded.value, updated_at = now();

-- Portfolio projects — PLACEHOLDERS, replace with verified info from actual sites
insert into portfolio_projects (
  id, title, slug, category, summary, overview, business_context, scope_role,
  verified_features, verified_tech_stack, project_url, media, published, featured,
  display_order, seo_title, seo_description, published_at
) values
  (
    '22222222-2222-2222-2222-222222222201',
    '[VERIFY] Kallazhagar Industries',
    'kallazhagar-industries',
    'Websites',
    '[VERIFY] Corporate website for CNC, VMC and Lathe machining company.',
    '[VERIFY] Business presentation, manufacturing capabilities, service presentation, enquiry-oriented experience.',
    '[VERIFY] Manufacturing industry — CNC, VMC and Lathe machining.',
    '[VERIFY] Corporate website design and development.',
    ARRAY['[VERIFY] Business presentation', '[VERIFY] Manufacturing capabilities', '[VERIFY] Service presentation', '[VERIFY] Enquiry-oriented experience'],
    ARRAY['[VERIFY] React', '[VERIFY] Tailwind CSS', '[VERIFY] Responsive design'],
    'https://www.kallazhagarindustries.com/',
    ARRAY['/projects/kallazhagar-industries/screenshot.png']::text[],
    true, true, 1,
    '[VERIFY] Kallazhagar Industries — Corporate Website',
    '[VERIFY] Professional digital presence for a CNC, VMC and Lathe machining company.',
    now()
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    '[VERIFY] Kallazhagar Billing Management',
    'kallazhagar-billing-management',
    'Web Applications',
    '[VERIFY] Business application for billing and delivery challan management.',
    '[VERIFY] Verified features and actual application workflows from billing.kallazhagarindustries.com.',
    '[VERIFY] Business management — billing and delivery challan.',
    '[VERIFY] Custom business management application.',
    ARRAY['[VERIFY] Billing management', '[VERIFY] Delivery challan management'],
    ARRAY['[VERIFY] Verify from actual application'],
    'https://billing.kallazhagarindustries.com/',
    ARRAY['/projects/kallazhagar-billing-management/screenshot.png']::text[],
    true, true, 2,
    '[VERIFY] Kallazhagar Billing Management — Business Application',
    '[VERIFY] Business application for billing and delivery challan management.',
    now()
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    '[VERIFY] Kalla Motors',
    'kalla-motors',
    'Digital Platforms',
    '[VERIFY] Automotive digital platform.',
    '[VERIFY] Digital platform for the automotive business. Inspect kallamotors.com for actual features.',
    '[VERIFY] Automotive industry.',
    '[VERIFY] Digital platform development.',
    ARRAY['[VERIFY] Verify from actual website'],
    ARRAY['[VERIFY] Verify from actual website'],
    'https://kallamotors.com/',
    ARRAY['/projects/kalla-motors/screenshot.png']::text[],
    true, true, 3,
    '[VERIFY] Kalla Motors — Automotive Digital Platform',
    '[VERIFY] Digital platform for the automotive business.',
    now()
  )
on conflict (id) do nothing;

-- Blog posts — PLACEHOLDERS, write real articles
insert into blog_posts (
  id, title, slug, excerpt, body, author_id, category_id, featured_image, alt_text,
  seo_title, seo_description, published, published_at, created_at, updated_at
) values
  (
    '33333333-3333-3333-3333-333333333301',
    '[WRITE] Digital Transformation for Manufacturing',
    'digital-transformation-manufacturing',
    '[WRITE] How manufacturing businesses can modernize with digital technology.',
    '[WRITE] Article body. Explain the problem, solution and approach without inventing statistics or outcomes.',
    null,
    '11111111-1111-1111-1111-111111111101',
    null,
    '[WRITE] Alt text for featured image',
    '[WRITE] Digital Transformation for Manufacturing',
    '[WRITE] Meta description (max 160 chars)',
    true,
    now(),
    now(),
    now()
  ),
  (
    '33333333-3333-3333-3333-333333333302',
    '[WRITE] AI Automation for Small Business',
    'ai-automation-small-business',
    '[WRITE] Practical AI automation ideas for small and medium businesses.',
    '[WRITE] Article body. Ground all claims in verified information only.',
    null,
    '11111111-1111-1111-1111-111111111102',
    null,
    '[WRITE] Alt text for featured image',
    '[WRITE] AI Automation for Small Business',
    '[WRITE] Meta description (max 160 chars)',
    true,
    now(),
    now(),
    now()
  )
on conflict (id) do nothing;
