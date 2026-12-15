import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('chatCompletion', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('returns fallback result without throwing when AI provider is not configured', async () => {
    delete process.env.AI_BASE_URL;
    delete process.env.AI_API_KEY;
    const { chatCompletion } = await import('./adapter');
    const res = await chatCompletion({
      messages: [{ role: 'user', content: 'Hello' }],
    });
    expect(res.ok).toBe(false);
    expect(res.fallback).toBe(true);
    expect(res.error).toBe('AI provider not configured');
  });

  it('returns timeout fallback on AbortError', async () => {
    process.env.AI_BASE_URL = 'http://localhost:20128/v1';
    process.env.AI_API_KEY = 'test-key';
    vi.stubGlobal('fetch', vi.fn(() => {
      const err = new Error('timeout');
      err.name = 'AbortError';
      throw err;
    }));
    const { chatCompletion } = await import('./adapter');
    const res = await chatCompletion({
      messages: [{ role: 'user', content: 'Hello' }],
      timeoutMs: 100,
    });
    expect(res.ok).toBe(false);
    expect(res.fallback).toBe(true);
    expect(res.error).toBe('AI provider timed out');
  });
});
