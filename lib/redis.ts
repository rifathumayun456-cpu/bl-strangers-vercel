import { Redis } from '@upstash/redis';
let instance: Redis | null = null;
export function redis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Upstash Redis credentials are missing.');
  if (!instance) instance = new Redis({ url, token });
  return instance;
}
export const TTL = 60 * 60;
