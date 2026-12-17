import { describe, it, expect } from 'vitest';
import { contactSchema } from './contact';

describe('contactSchema', () => {
  const base = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    company: 'Acme',
    phone: '+1-555-0100',
    service: 'AI & Business Automation',
    budget: '$10k-$25k',
    description: 'We need a customer portal with automation.',
    preferred_contact_method: 'Email',
  };

  it('accepts a valid submission', () => {
    const result = contactSchema.safeParse(base);
    expect(result.success).toBe(true);
  });

  it('rejects missing name', () => {
    const result = contactSchema.safeParse({ ...base, name: '' });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.errors[0].path).toContain('name');
  });

  it('rejects invalid email', () => {
    const result = contactSchema.safeParse({ ...base, email: 'not-an-email' });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.errors[0].path).toContain('email');
  });

  it('rejects description under 10 chars', () => {
    const result = contactSchema.safeParse({ ...base, description: 'short' });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.errors[0].path).toContain('description');
  });

  it('rejects description over 2000 chars', () => {
    const result = contactSchema.safeParse({ ...base, description: 'x'.repeat(2001) });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.errors[0].path).toContain('description');
  });

  it('rejects disallowed service', () => {
    const result = contactSchema.safeParse({ ...base, service: 'Not a real service' });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.errors[0].path).toContain('service');
  });

  it('allows optional null fields', () => {
    const result = contactSchema.safeParse({ ...base, company: null, phone: null, budget: null });
    expect(result.success).toBe(true);
  });

  it('allows omitting attribution', () => {
    const result = contactSchema.safeParse(base);
    expect(result.success).toBe(true);
  });
});
