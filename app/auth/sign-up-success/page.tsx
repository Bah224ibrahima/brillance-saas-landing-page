import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AuthCard } from "@/components/auth/auth-card"

export default function SignUpSuccessPage() {
  return (
    <AuthCard title="Check your email" description="We've sent you a confirmation link" contentClassName="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Please confirm your email address to activate your account, then sign in.
      </p>
      <Button asChild className="w-full">
        <Link href="/auth/login">Back to sign in</Link>
      </Button>
    </AuthCard>
  )
}
