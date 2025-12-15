"use client"

import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, AlertTriangle, Camera, TrendingUp, TrendingDown, Car } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function MetricsOverview() {
  const { data, error, isLoading } = useSWR("/api/analytics/summary", fetcher, {
    refreshInterval: 5000,
    revalidateOnFocus: true,
  })

  // Extract metrics from API response or use defaults
  const cameras = data?.data?.cameras || { total_cameras: 15, active_cameras: 15 }
  const incidents = data?.data?.incidents || { total_incidents: 0 }
  const traffic = data?.data?.traffic || { total_vehicles: 0, avg_congestion: 0 }

  const metrics = {
    totalCameras: cameras.total_cameras || 15,
    activeCameras: cameras.active_cameras || 15,
    activeIncidents: incidents.total_incidents || 0,
    avgCongestion: Math.round(traffic.avg_congestion || 0),
    totalVehicles: Math.round(traffic.total_vehicles || 0),
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="h-20 bg-muted animate-pulse rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Cameras</p>
              <p className="text-3xl font-bold mt-2">
                {metrics.activeCameras}/{metrics.totalCameras}
              </p>
              <p className="text-xs text-success mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                All operational
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Incidents</p>
              <p className="text-3xl font-bold mt-2">{metrics.activeIncidents}</p>
              <p
                className={`text-xs mt-1 flex items-center gap-1 ${metrics.activeIncidents > 0 ? "text-destructive" : "text-success"}`}
              >
                {metrics.activeIncidents > 0 ? (
                  <>
                    <AlertTriangle className="h-3 w-3" />
                    Requires attention
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-3 w-3" />
                    All clear
                  </>
                )}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg Congestion</p>
              <p className="text-3xl font-bold mt-2">{metrics.avgCongestion}%</p>
              <p
                className={`text-xs mt-1 flex items-center gap-1 ${
                  metrics.avgCongestion > 70 ? "text-warning" : "text-success"
                }`}
              >
                <TrendingUp className="h-3 w-3" />
                {metrics.avgCongestion > 70 ? "High traffic" : "Normal flow"}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
              <Activity className="h-6 w-6 text-warning" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Vehicles Tracked</p>
              <p className="text-3xl font-bold mt-2">{metrics.totalVehicles.toLocaleString()}</p>
              <p className="text-xs text-chart-2 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                Last 15 min
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center">
              <Car className="h-6 w-6 text-chart-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
