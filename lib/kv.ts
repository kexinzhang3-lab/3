const memoryStore: Record<string, string> = {};

export async function kvGet(key: string): Promise<unknown> {
  try {
    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
      const { kv } = await import("@vercel/kv");
      return await kv.get(key);
    }
  } catch {}
  const val = memoryStore[key];
  return val ? JSON.parse(val) : null;
}

export async function kvSet(
  key: string,
  value: unknown,
  ttl?: number
): Promise<void> {
  try {
    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
      const { kv } = await import("@vercel/kv");
      if (ttl) await kv.set(key, value, { ex: ttl });
      else await kv.set(key, value);
      return;
    }
  } catch {}
  memoryStore[key] = JSON.stringify(value);
}
