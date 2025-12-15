"use client"

import { Card } from "@/components/ui/card"
import { Activity, Car, AlertTriangle, TrendingUp } from "lucide-react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function LiveStatistics() {
  const { data: analytics } = useSWR("/api/analytics/summary", fetcher, {
    refreshInterval: 5000,
  })

  const { data: incidents } = useSWR("/api/incidents", fetcher, {
    refreshInterval: 3000,
  })

  const { data: cameras } = useSWR("/api/cameras", fetcher, {
    refreshInterval: 5000,
  })

  const activeIncidents = incidents?.data?.filter((i: any) => i.status === "active").length || 0

  // Analytics data structure: { success, data: { cameras, incidents, traffic, vehicleTypes } }
  const avgCongestion = analytics?.data?.traffic?.avg_congestion || 0
  const totalVehicles = analytics?.data?.traffic?.total_vehicles || 0
  const avgSpeed = Math.round(analytics?.data?.traffic?.avg_speed || 0)

  const stats = [
    {
      label: "Active Incidents",
      value: activeIncidents,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      label: "Avg Congestion",
      value: `${Math.round(avgCongestion)}%`,
      icon: Activity,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      label: "Vehicles Tracked",
      value: totalVehicles.toLocaleString(),
      icon: Car,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Avg Speed",
      value: `${avgSpeed} km/h`,
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
