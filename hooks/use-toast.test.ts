import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { reducer, toast, useToast } from "./use-toast"

type State = ReturnType<typeof reducer>

const makeToast = (id: string, overrides = {}) => ({
  id,
  open: true,
  title: `toast-${id}`,
  ...overrides,
})

describe("use-toast reducer", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it("ADD_TOAST prepends a toast but respects the toast limit of 1", () => {
    const start: State = { toasts: [] }
    const afterFirst = reducer(start, { type: "ADD_TOAST", toast: makeToast("1") })
    expect(afterFirst.toasts).toHaveLength(1)
    expect(afterFirst.toasts[0].id).toBe("1")

    const afterSecond = reducer(afterFirst, { type: "ADD_TOAST", toast: makeToast("2") })
    expect(afterSecond.toasts).toHaveLength(1)
    expect(afterSecond.toasts[0].id).toBe("2")
  })

  it("UPDATE_TOAST only patches the matching toast", () => {
    const start: State = { toasts: [makeToast("1", { title: "old" })] }
    const next = reducer(start, {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "new" },
    })
    expect(next.toasts[0].title).toBe("new")

    const noMatch = reducer(start, {
      type: "UPDATE_TOAST",
      toast: { id: "does-not-exist", title: "nope" },
    })
    expect(noMatch.toasts[0].title).toBe("old")
  })

  it("DISMISS_TOAST closes a single toast by id", () => {
    const start: State = { toasts: [makeToast("1"), makeToast("2")] }
    const next = reducer(start, { type: "DISMISS_TOAST", toastId: "1" })
    expect(next.toasts.find((t) => t.id === "1")?.open).toBe(false)
    expect(next.toasts.find((t) => t.id === "2")?.open).toBe(true)
  })

  it("DISMISS_TOAST closes every toast when no id is given", () => {
    const start: State = { toasts: [makeToast("1"), makeToast("2")] }
    const next = reducer(start, { type: "DISMISS_TOAST" })
    expect(next.toasts.every((t) => t.open === false)).toBe(true)
  })

  it("REMOVE_TOAST removes a single toast by id", () => {
    const start: State = { toasts: [makeToast("1"), makeToast("2")] }
    const next = reducer(start, { type: "REMOVE_TOAST", toastId: "1" })
    expect(next.toasts).toHaveLength(1)
    expect(next.toasts[0].id).toBe("2")
  })

  it("REMOVE_TOAST clears all toasts when no id is given", () => {
    const start: State = { toasts: [makeToast("1"), makeToast("2")] }
    const next = reducer(start, { type: "REMOVE_TOAST" })
    expect(next.toasts).toEqual([])
  })
})

describe("useToast + toast", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    // Flush any pending remove-queue timers so state resets between tests.
    act(() => {
      vi.runOnlyPendingTimers()
    })
    vi.useRealTimers()
  })

  it("adds a toast to the shared state and returns a handle", () => {
    const { result } = renderHook(() => useToast())

    let handle: ReturnType<typeof toast> | undefined
    act(() => {
      handle = result.current.toast({ title: "Hello" })
    })

    expect(handle?.id).toBeDefined()
    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].title).toBe("Hello")
    expect(result.current.toasts[0].open).toBe(true)
  })

  it("dismisses a toast via the returned handle", () => {
    const { result } = renderHook(() => useToast())

    let handle: ReturnType<typeof toast> | undefined
    act(() => {
      handle = result.current.toast({ title: "Bye" })
    })
    expect(result.current.toasts[0].open).toBe(true)

    act(() => {
      handle?.dismiss()
    })
    expect(result.current.toasts[0].open).toBe(false)
  })

  it("updates a toast via the returned handle", () => {
    const { result } = renderHook(() => useToast())

    let handle: ReturnType<typeof toast> | undefined
    act(() => {
      handle = result.current.toast({ title: "First" })
    })

    act(() => {
      handle?.update({ id: handle.id, title: "Second" } as never)
    })
    expect(result.current.toasts[0].title).toBe("Second")
  })

  it("dismiss() from the hook with no id closes the visible toast", () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.toast({ title: "Closable" })
    })

    act(() => {
      result.current.dismiss()
    })
    expect(result.current.toasts[0].open).toBe(false)
  })
})
