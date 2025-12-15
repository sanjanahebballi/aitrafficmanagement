"use client"

import { Activity, Car, TrendingUp } from "lucide-react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function DashboardHeader() {
  const { data: analytics } = useSWR("/api/analytics/summary", fetcher, {
    refreshInterval: 5000,
  })

  const avgCongestion = Math.round(analytics?.data?.traffic?.avg_congestion || 0)
  const totalVehicles = analytics?.data?.traffic?.total_vehicles || 0
  const avgSpeed = Math.round(analytics?.data?.traffic?.avg_speed || 0)

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Title and Subtitle */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Bangalore Traffic Control</h1>
              <p className="text-xs text-muted-foreground">AI-Powered Management System</p>
            </div>
          </div>

          {/* Right: Key Metrics */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-warning/10 border border-warning/20 rounded-lg">
              <Activity className="h-4 w-4 text-warning" />
              <span className="text-xs font-medium">Avg Congestion: {avgCongestion}%</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg">
              <Car className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium">Vehicles: {totalVehicles.toLocaleString()}</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/20 rounded-lg">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-xs font-medium">Avg Speed: {avgSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
