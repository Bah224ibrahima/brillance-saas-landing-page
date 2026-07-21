import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AuthCard } from "@/components/auth/auth-card"

export default function AuthErrorPage() {
  return (
    <AuthCard
      title="Authentication error"
      description="Something went wrong while signing you in"
      contentClassName="flex flex-col gap-4"
    >
      <p className="text-sm text-muted-foreground">
        The sign-in link may have expired or been used already. Please try again.
      </p>
      <Button asChild className="w-full">
        <Link href="/auth/login">Back to sign in</Link>
      </Button>
    </AuthCard>
  )
}
