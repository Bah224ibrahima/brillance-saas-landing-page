import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const createServerClient = vi.fn((..._args: unknown[]) => ({ __client: "server" }))
const cookieStore = {
  getAll: vi.fn(() => [{ name: "sb", value: "1" }]),
  set: vi.fn(),
}
const cookies = vi.fn(async () => cookieStore)

vi.mock("@supabase/ssr", () => ({
  createServerClient: (...args: unknown[]) => createServerClient(...args),
}))

vi.mock("next/headers", () => ({
  cookies: () => cookies(),
}))

import { createClient } from "./server"

type CookieAdapter = {
  getAll: () => unknown
  setAll: (c: { name: string; value: string; options?: unknown }[]) => void
}

function lastCookieAdapter(): CookieAdapter {
  const call = createServerClient.mock.calls.at(-1) as unknown[]
  return (call[2] as { cookies: CookieAdapter }).cookies
}

describe("createClient (server)", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co"
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key"
  })

  afterEach(() => {
    vi.clearAllMocks()
    cookieStore.set.mockReset()
  })

  it("awaits the cookie store and creates a server client with env vars", async () => {
    const client = await createClient()

    expect(cookies).toHaveBeenCalled()
    expect(createServerClient).toHaveBeenCalledWith(
      "https://example.supabase.co",
      "anon-key",
      expect.objectContaining({ cookies: expect.any(Object) }),
    )
    expect(client).toEqual({ __client: "server" })
  })

  it("getAll delegates to the cookie store", async () => {
    await createClient()
    const adapter = lastCookieAdapter()

    expect(adapter.getAll()).toEqual([{ name: "sb", value: "1" }])
    expect(cookieStore.getAll).toHaveBeenCalled()
  })

  it("setAll writes each cookie to the store", async () => {
    await createClient()
    const adapter = lastCookieAdapter()

    adapter.setAll([
      { name: "a", value: "1", options: { path: "/" } },
      { name: "b", value: "2", options: { path: "/" } },
    ])

    expect(cookieStore.set).toHaveBeenCalledTimes(2)
    expect(cookieStore.set).toHaveBeenNthCalledWith(1, "a", "1", { path: "/" })
  })

  it("setAll swallows errors thrown from a Server Component context", async () => {
    cookieStore.set.mockImplementation(() => {
      throw new Error("called from a Server Component")
    })
    await createClient()
    const adapter = lastCookieAdapter()

    expect(() => adapter.setAll([{ name: "a", value: "1" }])).not.toThrow()
  })
})
