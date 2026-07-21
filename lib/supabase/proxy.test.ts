import type { NextRequest } from "next/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const getUser = vi.fn()

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(() => ({
    auth: { getUser },
  })),
}))

const nextResponse = { __type: "next", cookies: { set: vi.fn() } }
const redirectResponse = { __type: "redirect" }
const nextFn = vi.fn((..._args: unknown[]) => nextResponse)
const redirectFn = vi.fn((..._args: unknown[]) => redirectResponse)

vi.mock("next/server", () => ({
  NextResponse: {
    next: (...args: unknown[]) => nextFn(...args),
    redirect: (...args: unknown[]) => redirectFn(...args),
  },
}))

import { createServerClient } from "@supabase/ssr"
import { updateSession } from "./proxy"

function makeRequest(pathname: string): NextRequest {
  const cloned = { pathname }
  return {
    cookies: {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    },
    nextUrl: {
      pathname,
      clone: vi.fn(() => cloned),
    },
  } as unknown as NextRequest
}

describe("updateSession", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co"
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key"
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it("passes the supabase env vars to createServerClient", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "u1" } } })
    await updateSession(makeRequest("/"))

    expect(createServerClient).toHaveBeenCalledWith(
      "https://example.supabase.co",
      "anon-key",
      expect.any(Object),
    )
  })

  it("returns the pass-through response for a public route", async () => {
    getUser.mockResolvedValue({ data: { user: null } })
    const res = await updateSession(makeRequest("/"))

    expect(redirectFn).not.toHaveBeenCalled()
    expect(res).toBe(nextResponse)
  })

  it("redirects unauthenticated users away from /dashboard to /auth/login", async () => {
    getUser.mockResolvedValue({ data: { user: null } })
    const req = makeRequest("/dashboard")
    const res = await updateSession(req)

    expect(req.nextUrl.clone).toHaveBeenCalled()
    expect(redirectFn).toHaveBeenCalledTimes(1)
    const redirectedUrl = redirectFn.mock.calls[0][0] as { pathname: string }
    expect(redirectedUrl.pathname).toBe("/auth/login")
    expect(res).toBe(redirectResponse)
  })

  it("allows authenticated users to reach /dashboard", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "u1" } } })
    const res = await updateSession(makeRequest("/dashboard"))

    expect(redirectFn).not.toHaveBeenCalled()
    expect(res).toBe(nextResponse)
  })

  it("does not redirect unauthenticated users on nested non-dashboard routes", async () => {
    getUser.mockResolvedValue({ data: { user: null } })
    const res = await updateSession(makeRequest("/auth/login"))

    expect(redirectFn).not.toHaveBeenCalled()
    expect(res).toBe(nextResponse)
  })

  it("wires a cookie adapter that reads from and writes to the request", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "u1" } } })
    const req = makeRequest("/")
    await updateSession(req)

    const call = (createServerClient as unknown as { mock: { calls: unknown[][] } })
      .mock.calls.at(-1) as unknown[]
    const adapter = (call[2] as {
      cookies: {
        getAll: () => unknown
        setAll: (c: { name: string; value: string; options?: unknown }[]) => void
      }
    }).cookies

    adapter.getAll()
    expect(req.cookies.getAll).toHaveBeenCalled()

    adapter.setAll([{ name: "sb", value: "token", options: { path: "/" } }])
    expect(req.cookies.set).toHaveBeenCalledWith("sb", "token")
    expect(nextFn).toHaveBeenCalled()
  })
})
