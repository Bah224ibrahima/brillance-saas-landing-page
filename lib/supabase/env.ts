// Shared Supabase environment configuration.
// Referencing `process.env.NEXT_PUBLIC_*` here keeps the values statically
// analyzable so Next.js can still inline them at build time.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
