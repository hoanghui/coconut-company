import { createHash } from 'crypto'

/**
 * PAYLOAD_SECRET signs admin sessions. Order of preference:
 *  1. PAYLOAD_SECRET (set this for real use — it always wins).
 *  2. Demo fallback derived from Vercel's auto-injected project/deployment id. It is NOT stored in
 *     this (public) repository, is identical across serverless instances, and is unguessable
 *     without access to the Vercel project.
 * Anything else is a hard error: never ship a constant secret in source control.
 */
export function resolvePayloadSecret(env: Record<string, string | undefined> = process.env): string {
  if (env.PAYLOAD_SECRET) return env.PAYLOAD_SECRET

  const seed = env.VERCEL_PROJECT_ID || env.VERCEL_DEPLOYMENT_ID
  if (seed) {
    return createHash('sha256').update(`tien-phuoc-tai:payload:${seed}`).digest('hex')
  }

  throw new Error('[payload] PAYLOAD_SECRET is not set. Copy .env.example to .env (or set it in Vercel) first.')
}
