// Server-only AI provider adapter (Omniroute).
// Provider/model configurable via AI_PROVIDER / AI_BASE_URL / AI_API_KEY (server-side only).
export async function chatCompletion(params: {
  messages: { role: string; content: string }[];
  system?: string;
}) {
  const baseUrl = process.env.AI_BASE_URL;
  const apiKey = process.env.AI_API_KEY;
  if (!baseUrl || !apiKey) {
    return { ok: false, error: 'AI provider not configured', fallback: true };
  }
  const res = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL ?? 'omniroute',
      messages: params.system
        ? [{ role: 'system', content: params.system }, ...params.messages]
        : params.messages,
      temperature: 0.3,
      max_tokens: 500,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    return { ok: false, error: `AI provider ${res.status}: ${body}`, fallback: true };
  }
  const data = await res.json();
  return {
    ok: true,
    content: data.choices?.[0]?.message?.content ?? '',
  };
}
