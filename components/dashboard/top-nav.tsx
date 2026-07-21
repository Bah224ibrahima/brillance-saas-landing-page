"use client"

import { Moon, Sun, Search, Settings } from "lucide-react"
import { useTheme } from "next-themes"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const links = [
  { label: "Overview", active: true },
  { label: "Customers", active: false },
  { label: "Products", active: false },
  { label: "Settings", active: false },
]

export function TopNav() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      <nav className="hidden items-center gap-4 text-sm md:flex lg:gap-6">
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            className={
              link.active
                ? "font-medium text-foreground transition-colors"
                : "font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-60"
            }
            disabled={!link.active}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <button
            type="button"
            className="flex h-9 w-40 items-center justify-between rounded-md border bg-background pl-8 pr-2 text-sm text-muted-foreground lg:w-64"
          >
            <span>Search</span>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>K
            </kbd>
          </button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          <Sun className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <Button variant="ghost" size="icon" aria-label="Open theme settings">
          <Settings className="size-5" />
        </Button>

        <Avatar className="size-8">
          <AvatarFallback className="bg-muted text-xs font-medium">SN</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
