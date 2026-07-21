import type React from "react"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface AuthCardProps {
  title: string
  description: string
  children: React.ReactNode
  contentClassName?: string
}

/**
 * Centered card layout shared by every auth screen (login, sign-up,
 * sign-up success, error).
 */
export function AuthCard({ title, description, children, contentClassName }: AuthCardProps) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-muted/40 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent className={cn(contentClassName)}>{children}</CardContent>
        </Card>
      </div>
    </div>
  )
}
