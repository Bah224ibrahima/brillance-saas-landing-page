import { describe, expect, it } from "vitest"
import { cn } from "./utils"

describe("cn", () => {
  it("joins multiple class name strings", () => {
    expect(cn("a", "b", "c")).toBe("a b c")
  })

  it("ignores falsy values", () => {
    expect(cn("a", false, null, undefined, 0, "", "b")).toBe("a b")
  })

  it("supports conditional object syntax from clsx", () => {
    expect(cn("base", { active: true, disabled: false })).toBe("base active")
  })

  it("flattens array inputs", () => {
    expect(cn(["a", "b"], "c")).toBe("a b c")
  })

  it("merges conflicting tailwind classes keeping the last one", () => {
    expect(cn("px-2", "px-4")).toBe("px-4")
    expect(cn("text-sm", "text-lg")).toBe("text-lg")
  })

  it("keeps non-conflicting tailwind classes", () => {
    expect(cn("px-2", "py-4")).toBe("px-2 py-4")
  })

  it("resolves conflicts introduced through conditionals", () => {
    expect(cn("p-2", { "p-4": true })).toBe("p-4")
  })

  it("returns an empty string when given no meaningful input", () => {
    expect(cn()).toBe("")
    expect(cn(false, null, undefined)).toBe("")
  })
})
