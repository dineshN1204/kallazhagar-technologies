// Server-only email adapter using Resend.
// Do not import into client components; RESEND_API_KEY must stay server-side.
export interface EmailParams {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEnquiryEmail(params: EmailParams): Promise<{ ok: boolean; error?: string; data?: any }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || 'Kallazhagar Technologies <noreply@kallatech23@gmail.com>';

  if (!apiKey) {
    console.warn('[Email] RESEND_API_KEY not configured, skipping email send');
    return { ok: false, error: 'Resend not configured' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error('[Email] Resend error:', res.status, body);
      return { ok: false, error: `Resend ${res.status}: ${body}` };
    }

    const data = await res.json();
    return { ok: true, data };
  } catch (err: any) {
    console.error('[Email] Resend exception:', err);
    return { ok: false, error: err.message };
  }
}

export function generateEnquiryEmail(enquiry: {
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  service: string | null;
  budget: string | null;
  description: string;
  preferred_contact_method: string | null;
}): { html: string; text: string; subject: string } {
  const subject = `New Project Enquiry from ${enquiry.name}`;

  const text = `
New Project Enquiry

Name: ${enquiry.name}
Email: ${enquiry.email}
Company: ${enquiry.company || 'Not provided'}
Phone: ${enquiry.phone || 'Not provided'}
Service Required: ${enquiry.service || 'Not specified'}
Budget: ${enquiry.budget || 'Not specified'}
Preferred Contact Method: ${enquiry.preferred_contact_method || 'Not specified'}

Project Description:
${enquiry.description}
  `.trim();

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #111827; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #071426 0%, #625BFF 100%); padding: 30px; border-radius: 12px 12px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 600;">New Project Enquiry</h1>
  </div>
  <div style="background: #ffffff; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426; width: 180px;">Name</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.name}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Email</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;"><a href="mailto:${enquiry.email}" style="color: #625BFF; text-decoration: none;">${enquiry.email}</a></td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Company</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.company || 'Not provided'}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Phone</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.phone || 'Not provided'}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Service Required</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.service || 'Not specified'}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Budget</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.budget || 'Not specified'}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #071426;">Preferred Contact</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #111827;">${enquiry.preferred_contact_method || 'Not specified'}</td>
      </tr>
    </table>

    <div style="margin-top: 24px;">
      <h3 style="color: #071426; font-size: 16px; font-weight: 600; margin-bottom: 12px;">Project Description</h3>
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; color: #111827;">${enquiry.description}</div>
    </div>

    <div style="margin-top: 24px; padding: 16px; background: #f0f9ff; border-radius: 8px; border: 1px solid #bae6fd;">
      <p style="margin: 0; font-size: 14px; color: #0369a1;">
        <strong>Reply directly to this email</strong> to respond to ${enquiry.name} at ${enquiry.email}
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();

  return { html, text, subject };
}
