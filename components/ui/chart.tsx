"use client"

import React from "react"
import { Tooltip } from "@/components/ui/tooltip"
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ScatterChart,
  Scatter,
  ReferenceLine,
  AreaChart,
  Area,
} from "recharts"
import { cn } from "@/lib/utils"

const DEFAULT_COLORS = [
  "#22c55e",
  "#ef4444",
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
]

const getColor = (
  colors: string[] | undefined,
  index: number
) => {
  const safeColors =
    colors && colors.length > 0
      ? colors
      : DEFAULT_COLORS

  return safeColors[index % safeColors.length]
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative h-full w-full", className)}
    {...props}
  >
    {children}
  </div>
))

ChartContainer.displayName = "ChartContainer"

const ChartTooltipContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "bg-background p-2 rounded-md shadow-md",
      className
    )}
    {...props}
  />
)

const ChartTooltip = ({
  className,
  ...props
}: any) => (
  <RechartsTooltip
    wrapperClassName={cn(
      "z-50 pointer-events-auto",
      className
    )}
    {...props}
  />
)

const ChartLegend = (props: any) => (
  <Legend
    {...props}
    wrapperStyle={{
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    }}
  />
)

const Chart = ({
  type,
  data,
  index,
  categories,
  valueFormatter,
  colors,
  className,
  ...props
}: any) => {
  const chartType = type.toLowerCase()

  if (chartType === "line") {
    return (
      <ChartContainer className={className} {...props}>
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <RechartsLineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={index} />
            <YAxis tickFormatter={valueFormatter} />
            <ChartTooltip />
            <ChartLegend />
            {categories.map(
              (category: string, i: number) => (
                <Line
                  key={category}
                  type="monotone"
                  dataKey={category}
                  stroke={getColor(colors, i)}
                  strokeWidth={2}
                />
              )
            )}
          </RechartsLineChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  if (chartType === "bar") {
    return (
      <ChartContainer className={className} {...props}>
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <RechartsBarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={index} />
            <YAxis tickFormatter={valueFormatter} />
            <ChartTooltip />
            <ChartLegend />
            {categories.map(
              (category: string, i: number) => (
                <Bar
                  key={category}
                  dataKey={category}
                  fill={getColor(colors, i)}
                />
              )
            )}
          </RechartsBarChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  if (
    chartType === "pie" ||
    chartType === "donut"
  ) {
    return (
      <ChartContainer className={className} {...props}>
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <RechartsPieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={
                chartType === "donut" ? 40 : 0
              }
              label
            >
              {data.map((_: any, i: number) => (
                <Cell
                  key={i}
                  fill={getColor(colors, i)}
                />
              ))}
            </Pie>
            <ChartTooltip />
            <ChartLegend />
          </RechartsPieChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  return <div>Unsupported chart type</div>
}

export {
  Chart,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  RechartsLineChart as LineChart,
  RechartsPieChart as PieChart,
  RechartsBarChart as BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Line,
  Pie,
  Cell,
  Bar,
  Legend,
  ScatterChart,
  Scatter,
  AreaChart,
  Area,
  ReferenceLine,
}