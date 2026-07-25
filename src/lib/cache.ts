/**
 * Simple in-memory cache with TTL support for RAG optimization
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

export class Cache<T> {
  private cache: Map<string, CacheEntry<T>> = new Map();
  private readonly defaultTTL: number;
  private readonly maxSize: number;

  constructor(defaultTTLMs: number = 5 * 60 * 1000, maxSize: number = 100) {
    this.defaultTTL = defaultTTLMs;
    this.maxSize = maxSize;
  }

  set(key: string, value: T, ttlMs?: number): void {
    // Evict oldest entries if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey) {
        this.cache.delete(oldestKey);
      }
    }

    this.cache.set(key, {
      value,
      expiresAt: Date.now() + (ttlMs ?? this.defaultTTL),
    });
  }

  get(key: string): T | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }

    return entry.value;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

/**
 * Generate a cache key from query parameters
 */
export function generateCacheKey(
  prefix: string,
  ...args: (string | number | undefined)[]
): string {
  const normalized = args
    .filter((arg) => arg !== undefined)
    .map((arg) => String(arg).toLowerCase().trim())
    .join(":");
  return `${prefix}:${normalized}`;
}
