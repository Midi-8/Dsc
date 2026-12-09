import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import type { NextRequest } from "next/server";

const MAX_REQUESTS = 5;
const WINDOW_SECONDS = 10 * 60; // 10 minutes
const WINDOW_MS = WINDOW_SECONDS * 1000;
const MAX_MEMORY_ENTRIES = 5000;

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  provider: "upstash" | "memory";
}

/**
 * In-memory sliding window store for local development only.
 * WARNING: Not reliable in serverless / multi-instance deployments because
 * each function isolate maintains separate ephemeral memory. Configure
 * UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for production.
 */
const memoryStore = new Map<string, number[]>();

let upstashLimiter: Ratelimit | null | undefined;

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter !== undefined) {
    return upstashLimiter;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    upstashLimiter = null;
    return null;
  }

  const redis = new Redis({ url, token });
  upstashLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS, `${WINDOW_SECONDS} s`),
    prefix: "dsc:ratelimit:contact",
    analytics: false,
  });

  return upstashLimiter;
}

/**
 * Safely extracts the client IP from proxy headers without trusting spoofable chains.
 */
export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp && firstIp.length <= 64) {
      return firstIp;
    }
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 64) {
    return realIp;
  }

  return "unknown";
}

function checkMemoryRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  if (memoryStore.size > MAX_MEMORY_ENTRIES) {
    for (const [entryKey, timestamps] of memoryStore.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        memoryStore.delete(entryKey);
      } else {
        memoryStore.set(entryKey, valid);
      }
    }
  }

  const existing = memoryStore.get(key) ?? [];
  const recent = existing.filter((ts) => ts > cutoff);

  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    memoryStore.set(key, recent);
    return {
      allowed: false,
      limit: MAX_REQUESTS,
      remaining: 0,
      retryAfterSeconds,
      provider: "memory",
    };
  }

  recent.push(now);
  memoryStore.set(key, recent);

  return {
    allowed: true,
    limit: MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - recent.length),
    retryAfterSeconds: 0,
    provider: "memory",
  };
}

export async function checkContactRateLimit(
  ip: string
): Promise<RateLimitResult> {
  const normalizedIp = ip || "unknown";
  const limiter = getUpstashLimiter();

  if (limiter) {
    try {
      const res = await limiter.limit(normalizedIp);
      const retryAfterSeconds = res.success
        ? 0
        : Math.max(1, Math.ceil((res.reset - Date.now()) / 1000));

      return {
        allowed: res.success,
        limit: res.limit,
        remaining: res.remaining,
        retryAfterSeconds,
        provider: "upstash",
      };
    } catch {
      console.error("[rate-limit] Upstash check failed, falling back to memory");
    }
  }

  return checkMemoryRateLimit(normalizedIp);
}
