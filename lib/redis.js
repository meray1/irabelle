import { Redis } from "@upstash/redis";

// Vercel's Upstash integration auto-injects UPSTASH_REDIS_REST_URL
// and UPSTASH_REDIS_REST_TOKEN. Redis.fromEnv() reads them directly.
//
// If either is missing (e.g. during local dev before you've pulled
// env vars), the helpers below degrade gracefully — they no-op on
// write and return an empty array on read, so the UI still works.

let _redis = null;

export function getRedis() {
  if (_redis) return _redis;
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  _redis = Redis.fromEnv();
  return _redis;
}

const KEY = "proposals";

export async function saveProposal(record) {
  const redis = getRedis();
  if (!redis) {
    console.warn("[date-proposal] No Redis configured — proposal logged only:", record);
    return false;
  }
  // LPUSH so the newest entry is at index 0 when we LRANGE.
  await redis.lpush(KEY, JSON.stringify(record));
  return true;
}

export async function listProposals() {
  const redis = getRedis();
  if (!redis) return [];
  const raw = await redis.lrange(KEY, 0, -1);
  // The Upstash SDK auto-parses JSON strings back into objects.
  return raw.map((item) => (typeof item === "string" ? safeParse(item) : item)).filter(Boolean);
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
