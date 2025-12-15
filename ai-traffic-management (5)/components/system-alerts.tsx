"use client"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Bell, CheckCircle, Info, XCircle, Check } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function SystemAlerts() {
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium">("all")

  const { data, error, isLoading, mutate } = useSWR("/api/alerts?status=active", fetcher, {
    refreshInterval: 10000,
    revalidateOnFocus: true,
  })

  const alerts = data?.data || []

  // Filter alerts by severity
  const filteredAlerts = filter === "all" ? alerts : alerts.filter((a: any) => a.severity === filter)

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return XCircle
      case "high":
        return AlertCircle
      case "medium":
        return Info
      case "low":
        return CheckCircle
      default:
        return Bell
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive"
      case "high":
        return "warning"
      case "medium":
        return "secondary"
      case "low":
        return "default"
      default:
        return "default"
    }
  }

  const getTimeAgo = (date: string | Date) => {
    const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  const handleAcknowledge = async (alertId: string) => {
    try {
      await fetch(`/api/alerts/${alertId}/acknowledge`, { method: "POST" })
      mutate() // Refresh data
    } catch (error) {
      console.error("[v0] Failed to acknowledge alert:", error)
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>System Alerts</CardTitle>
          <CardDescription>Loading alerts...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Real-time notifications and warnings</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={filter === "all" ? "default" : "ghost"} size="sm" onClick={() => setFilter("all")}>
              All
            </Button>
            <Button
              variant={filter === "critical" ? "default" : "ghost"}
              size="sm"
              onClick={() => setFilter("critical")}
            >
              Critical
            </Button>
            <Button variant="ghost" size="icon" onClick={() => mutate()}>
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {filteredAlerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle className="h-12 w-12 text-success mb-2" />
              <p className="text-sm font-medium">No Active Alerts</p>
              <p className="text-xs text-muted-foreground">System running smoothly</p>
            </div>
          ) : (
            filteredAlerts.slice(0, 5).map((alert: any) => {
              const Icon = getAlertIcon(alert.severity)
              return (
                <div
                  key={alert.id}
                  className="flex gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                >
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      alert.severity === "critical"
                        ? "bg-destructive/10"
                        : alert.severity === "high"
                          ? "bg-warning/10"
                          : "bg-secondary/10"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        alert.severity === "critical"
                          ? "text-destructive"
                          : alert.severity === "high"
                            ? "text-warning"
                            : "text-secondary"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-semibold">{alert.title}</h4>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {getTimeAgo(alert.created_at)}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground mb-2">{alert.message}</p>

                    <div className="flex items-center gap-2">
                      <Badge variant={getSeverityColor(alert.severity) as any} className="text-xs capitalize">
                        {alert.severity}
                      </Badge>
                      <Badge variant="outline" className="text-xs capitalize">
                        {alert.alert_type}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 px-2 ml-auto"
                        onClick={() => handleAcknowledge(alert.id)}
                      >
                        <Check className="h-3 w-3 mr-1" />
                        Acknowledge
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        <Button variant="outline" className="w-full mt-3 bg-transparent" size="sm">
          View All Alerts ({alerts.length})
        </Button>
      </CardContent>
    </Card>
  )
}
