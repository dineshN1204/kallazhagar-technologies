import { z } from 'zod';

export const contactSchema = z.object({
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

export const inviteSchema = z.object({
  email: z.string().trim().email(),
  role: z.enum(['owner', 'administrator', 'editor', 'sales']).default('editor'),
});

export const statusUpdateSchema = z.object({
  status: z.enum(['new', 'reviewing', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'spam', 'archived']),
  internal_notes: z.string().trim().max(2000).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
