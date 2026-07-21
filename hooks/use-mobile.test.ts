import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useIsMobile } from "./use-mobile"

type ChangeListener = () => void

function setupMatchMedia(initialWidth: number) {
  const listeners = new Set<ChangeListener>()

  const setWidth = (width: number) => {
    ;(window as unknown as { innerWidth: number }).innerWidth = width
  }

  setWidth(initialWidth)

  const matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: window.innerWidth < 768,
    media: query,
    onchange: null,
    addEventListener: (_: string, cb: ChangeListener) => listeners.add(cb),
    removeEventListener: (_: string, cb: ChangeListener) => listeners.delete(cb),
    addListener: (cb: ChangeListener) => listeners.add(cb),
    removeListener: (cb: ChangeListener) => listeners.delete(cb),
    dispatchEvent: () => false,
  }))

  window.matchMedia = matchMedia as unknown as typeof window.matchMedia

  return {
    matchMedia,
    changeWidth(width: number) {
      setWidth(width)
      listeners.forEach((cb) => cb())
    },
    listenerCount: () => listeners.size,
  }
}

describe("useIsMobile", () => {
  const originalMatchMedia = window.matchMedia
  const originalInnerWidth = window.innerWidth

  afterEach(() => {
    window.matchMedia = originalMatchMedia
    ;(window as unknown as { innerWidth: number }).innerWidth = originalInnerWidth
    vi.restoreAllMocks()
  })

  it("returns true when viewport is below the mobile breakpoint", () => {
    setupMatchMedia(500)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it("returns false when viewport is at or above the mobile breakpoint", () => {
    setupMatchMedia(1024)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })

  it("treats exactly 768px as not mobile (breakpoint boundary)", () => {
    setupMatchMedia(768)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })

  it("updates when the media query change event fires", () => {
    const mm = setupMatchMedia(1024)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)

    act(() => {
      mm.changeWidth(400)
    })
    expect(result.current).toBe(true)

    act(() => {
      mm.changeWidth(900)
    })
    expect(result.current).toBe(false)
  })

  it("removes its change listener on unmount", () => {
    const mm = setupMatchMedia(500)
    const { unmount } = renderHook(() => useIsMobile())
    expect(mm.listenerCount()).toBe(1)

    unmount()
    expect(mm.listenerCount()).toBe(0)
  })
})
