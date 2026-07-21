"use client"

import { Bar, BarChart, XAxis } from "recharts"

import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

const data = [
  { month: "Jan", total: 3200 },
  { month: "Feb", total: 2100 },
  { month: "Mar", total: 4300 },
  { month: "Apr", total: 1200 },
  { month: "May", total: 2400 },
  { month: "Jun", total: 1100 },
  { month: "Jul", total: 3400 },
  { month: "Aug", total: 5200 },
  { month: "Sep", total: 2600 },
  { month: "Oct", total: 4100 },
  { month: "Nov", total: 1900 },
  { month: "Dec", total: 3700 },
]

const chartConfig = {
  total: {
    label: "Total",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function OverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <BarChart data={data} accessibilityLayer>
        <XAxis
          dataKey="month"
          stroke="var(--muted-foreground)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
