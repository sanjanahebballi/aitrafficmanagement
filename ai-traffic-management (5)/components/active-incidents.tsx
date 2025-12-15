"use client"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Car, Clock, MapPin, CheckCircle2, Eye } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ActiveIncidents() {
  const [selectedSeverity, setSelectedSeverity] = useState<string | null>(null)

  const { data, error, isLoading, mutate } = useSWR("/api/incidents?status=active", fetcher, {
    refreshInterval: 15000,
    revalidateOnFocus: true,
  })

  const incidents = data?.data || []

  // Filter by severity if selected
  const filteredIncidents = selectedSeverity ? incidents.filter((i: any) => i.severity === selectedSeverity) : incidents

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

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case "accident":
        return AlertTriangle
      case "breakdown":
        return Car
      case "congestion":
        return AlertTriangle
      default:
        return AlertTriangle
    }
  }

  const getTimeAgo = (date: string | Date) => {
    const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  const handleResolve = async (incidentId: string) => {
    try {
      await fetch(`/api/incidents/${incidentId}/resolve`, { method: "POST" })
      mutate() // Refresh data
    } catch (error) {
      console.error("[v0] Failed to resolve incident:", error)
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Active Incidents</CardTitle>
          <CardDescription>Loading incidents...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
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
            <CardTitle>Active Incidents</CardTitle>
            <CardDescription>AI-detected traffic incidents</CardDescription>
          </div>
          <div className="flex gap-1">
            <Badge
              variant={selectedSeverity === "critical" ? "destructive" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedSeverity(selectedSeverity === "critical" ? null : "critical")}
            >
              Critical
            </Badge>
            <Badge
              variant={selectedSeverity === "high" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedSeverity(selectedSeverity === "high" ? null : "high")}
            >
              High
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filteredIncidents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-success mb-2" />
              <p className="text-sm font-medium">No Active Incidents</p>
              <p className="text-xs text-muted-foreground">All roads clear</p>
            </div>
          ) : (
            filteredIncidents.slice(0, 6).map((incident: any) => {
              const Icon = getIncidentIcon(incident.incident_type)
              return (
                <div
                  key={incident.id}
                  className="flex gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                >
                  <div
                    className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      incident.severity === "critical"
                        ? "bg-destructive/10"
                        : incident.severity === "high"
                          ? "bg-warning/10"
                          : "bg-secondary/10"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        incident.severity === "critical"
                          ? "text-destructive"
                          : incident.severity === "high"
                            ? "text-warning"
                            : "text-secondary"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-semibold capitalize">
                        {incident.incident_type?.replace("_", " ") || "Unknown"}
                      </h4>
                      <Badge variant={getSeverityColor(incident.severity) as any} className="text-xs capitalize">
                        {incident.severity}
                      </Badge>
                    </div>

                    <p className="text-xs text-foreground mb-2">{incident.description}</p>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {incident.camera_name || "Unknown Location"}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {getTimeAgo(incident.detected_at)}
                      </div>
                      {incident.ai_confidence && (
                        <div className="flex items-center gap-1">
                          <span>AI: {Math.round(incident.ai_confidence)}%</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs bg-transparent"
                        onClick={() => handleResolve(incident.id)}
                      >
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Resolve
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {filteredIncidents.length > 6 && (
          <Button variant="outline" className="w-full mt-3 bg-transparent" size="sm">
            View All Incidents ({filteredIncidents.length})
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
