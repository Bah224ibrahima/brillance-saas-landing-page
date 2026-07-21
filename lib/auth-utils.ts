/**
 * Normalize an unknown thrown value into a user-facing message.
 */
export function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "An error occurred"
}

/**
 * Resolve the redirect URL used by Supabase auth flows, preferring the
 * dev override env var and falling back to the current origin's callback.
 */
export function getAuthRedirectUrl(): string {
  return process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`
}
