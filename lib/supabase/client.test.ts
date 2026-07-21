import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const createBrowserClient = vi.fn((..._args: unknown[]) => ({ __client: "browser" }))

vi.mock("@supabase/ssr", () => ({
  createBrowserClient: (...args: unknown[]) => createBrowserClient(...args),
}))

import { createClient } from "./client"

describe("createClient (browser)", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co"
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key"
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it("creates a browser client with the public env vars", () => {
    const client = createClient()

    expect(createBrowserClient).toHaveBeenCalledWith(
      "https://example.supabase.co",
      "anon-key",
    )
    expect(client).toEqual({ __client: "browser" })
  })
})
