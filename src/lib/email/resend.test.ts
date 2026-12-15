import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { generateEnquiryEmail } from './resend';

describe('generateEnquiryEmail', () => {
  it('renders subject, text and html with enquiry fields', () => {
    const { subject, text, html } = generateEnquiryEmail({
      name: 'Ada',
      email: 'ada@example.com',
      company: 'Acme',
      phone: '+1-555-0100',
      service: 'AI & Business Automation',
      budget: '$10k-$25k',
      preferred_contact_method: 'Email',
      description: 'We need a customer portal.',
    });

    expect(subject).toBe('New Project Enquiry from Ada');
    expect(text).toContain('Ada');
    expect(text).toContain('ada@example.com');
    expect(text).toContain('Acme');
    expect(text).toContain('AI & Business Automation');
    expect(text).toContain('We need a customer portal.');
    expect(html).toContain('New Project Enquiry');
    expect(html).toContain('We need a customer portal.');
  });

  it('handles null optional fields gracefully', () => {
    const { text, html } = generateEnquiryEmail({
      name: 'Ada',
      email: 'ada@example.com',
      company: null,
      phone: null,
      service: null,
      budget: null,
      preferred_contact_method: null,
      description: 'Hello.',
    });

    expect(text).toContain('Not provided');
    expect(text).toContain('Not specified');
    expect(html).toContain('Not provided');
    expect(html).toContain('Not specified');
  });
});

describe('sendEnquiryEmail', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it('returns not-configured result without throwing when RESEND_API_KEY is missing', async () => {
    delete process.env.RESEND_API_KEY;
    const { sendEnquiryEmail: send } = await import('./resend');
    const res = await send({
      to: 'a@example.com',
      subject: 's',
      html: '<p>s</p>',
      text: 's',
    });
    expect(res.ok).toBe(false);
    expect(res.error).toBe('Resend not configured');
  });
});
