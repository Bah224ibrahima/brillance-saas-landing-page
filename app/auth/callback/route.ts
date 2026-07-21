import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

function errorRedirect(origin: string, reason: string) {
  const url = new URL("/auth/error", origin)
  url.searchParams.set("reason", reason)
  return NextResponse.redirect(url)
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"

  // The provider can redirect back with an explicit error instead of a code.
  const providerError = searchParams.get("error_description") ?? searchParams.get("error")
  if (providerError) {
    console.error("[auth/callback] OAuth provider returned an error:", providerError)
    return errorRedirect(origin, providerError)
  }

  if (!code) {
    console.error("[auth/callback] Missing authorization code in callback request")
    return errorRedirect(origin, "Missing authorization code.")
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.exchangeCodeForSession(code)
  if (error) {
    console.error("[auth/callback] Failed to exchange code for session:", error.message)
    return errorRedirect(origin, error.message)
  }

  return NextResponse.redirect(`${origin}${next}`)
}
