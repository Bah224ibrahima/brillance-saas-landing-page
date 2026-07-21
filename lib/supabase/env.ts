/**
 * Reads a required public Supabase environment variable, throwing a clear,
 * actionable error when it is missing instead of letting a non-null assertion
 * fail with a cryptic runtime error deep inside the Supabase client.
 */
function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". ` +
        "Add it to your environment (e.g. .env.local) before starting the app.",
    )
  }
  return value
}

export function getSupabaseEnv() {
  return {
    url: requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  }
}
