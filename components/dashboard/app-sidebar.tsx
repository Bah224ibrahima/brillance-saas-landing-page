"use client"

import type * as React from "react"
import {
  Command,
  LayoutDashboard,
  ListChecks,
  Package,
  MessagesSquare,
  Users,
  ShieldCheck,
  Lock,
  Bug,
  Settings,
  HelpCircle,
  ChevronsUpDown,
  ChevronRight,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { DashboardUser } from "@/components/dashboard/user-menu"

type NavItem = {
  title: string
  icon: React.ElementType
  badge?: string
  isActive?: boolean
  hasChildren?: boolean
}

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "General",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, isActive: true },
      { title: "Tasks", icon: ListChecks },
      { title: "Apps", icon: Package },
      { title: "Chats", icon: MessagesSquare, badge: "3" },
      { title: "Users", icon: Users },
      { title: "Secured by Clerk", icon: ShieldCheck, hasChildren: true },
    ],
  },
  {
    label: "Pages",
    items: [
      { title: "Auth", icon: Lock, hasChildren: true },
      { title: "Errors", icon: Bug, hasChildren: true },
    ],
  },
  {
    label: "Other",
    items: [
      { title: "Settings", icon: Settings, hasChildren: true },
      { title: "Help Center", icon: HelpCircle },
    ],
  },
]

export function AppSidebar({ user, ...props }: React.ComponentProps<typeof Sidebar> & { user: DashboardUser }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Command className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Shadcn Admin</span>
                <span className="truncate text-xs text-muted-foreground">Vite + ShadcnUI</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={item.isActive} tooltip={item.title}>
                    <item.icon className="size-4" />
                    <span>{item.title}</span>
                    {item.hasChildren && <ChevronRight className="ml-auto size-4" />}
                  </SidebarMenuButton>
                  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Avatar className="size-8 rounded-lg">
                {user.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl || "/placeholder.svg"} alt={user.name} className="rounded-lg" />
                ) : null}
                <AvatarFallback className="rounded-lg bg-muted text-xs font-medium">{user.initials}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
