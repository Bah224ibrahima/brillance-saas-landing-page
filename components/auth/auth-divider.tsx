/**
 * "Or continue with" separator used between the credentials form and the
 * OAuth provider buttons.
 */
export function AuthDivider({ label = "Or continue with" }: { label?: string }) {
  return (
    <div className="my-4 flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="text-xs uppercase text-muted-foreground">{label}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  )
}
