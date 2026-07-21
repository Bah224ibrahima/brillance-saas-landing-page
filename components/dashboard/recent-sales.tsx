import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const sales = [
  { name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+$1,999.00", initials: "OM" },
  { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00", initials: "JL" },
  { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+$299.00", initials: "IN" },
  { name: "William Kim", email: "will@email.com", amount: "+$99.00", initials: "WK" },
  { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00", initials: "SD" },
]

export function RecentSales() {
  return (
    <div className="space-y-6">
      {sales.map((sale) => (
        <div key={sale.email} className="flex items-center gap-4">
          <Avatar className="size-9">
            <AvatarFallback className="bg-muted text-xs font-medium">{sale.initials}</AvatarFallback>
          </Avatar>
          <div className="grid gap-0.5">
            <p className="text-sm font-medium leading-none">{sale.name}</p>
            <p className="text-sm text-muted-foreground">{sale.email}</p>
          </div>
          <div className="ml-auto text-sm font-medium">{sale.amount}</div>
        </div>
      ))}
    </div>
  )
}
