import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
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

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API server listening on ${port}`));
