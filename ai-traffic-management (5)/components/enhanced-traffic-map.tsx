"use client"

import { useEffect, useState, useRef } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Camera,
  MapPin,
  Navigation,
  ZoomIn,
  ZoomOut,
  Layers,
  Maximize2,
  Car,
  Clock,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"
import dynamic from "next/dynamic"

// Dynamically import the Map component to avoid SSR issues
const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">Loading Map...</div>
})

// Bangalore zones with detailed traffic data
const TRAFFIC_ZONES = [
  {
    id: "zone_central",
    name: "Central Bangalore",
    cameras: ["CAM_MG_001", "CAM_BRIGADE_001", "CAM_UB_CITY_001"],
    avgCongestion: 78,
    vehiclesTracked: 3247,
    avgSpeed: 18,
    incidents: 3,
    color: "#ef4444",
  },
  {
    id: "zone_south",
    name: "South Bangalore",
    cameras: ["CAM_SILK_001", "CAM_KOWH_001", "CAM_ELEC_001", "CAM_HOSA_001"],
    avgCongestion: 85,
    vehiclesTracked: 4521,
    avgSpeed: 15,
    incidents: 5,
    color: "#dc2626",
  },
  {
    id: "zone_north",
    name: "North Bangalore",
    cameras: ["CAM_YESP_001", "CAM_BELLARY_001", "CAM_HEBBAL_001"],
    avgCongestion: 65,
    vehiclesTracked: 2873,
    avgSpeed: 25,
    incidents: 2,
    color: "#f59e0b",
  },
  {
    id: "zone_east",
    name: "East Bangalore",
    cameras: ["CAM_INDR_001", "CAM_WHITE_001", "CAM_MARATHALLI_001"],
    avgCongestion: 52,
    vehiclesTracked: 2156,
    avgSpeed: 32,
    incidents: 1,
    color: "#3b82f6",
  },
  {
    id: "zone_west",
    name: "West Bangalore",
    cameras: ["CAM_MYSORE_001", "CAM_RAJAJINAGAR_001"],
    avgCongestion: 45,
    vehiclesTracked: 1842,
    avgSpeed: 35,
    incidents: 1,
    color: "#10b981",
  },
]

// Enhanced camera locations with real-time data
const CAMERA_LOCATIONS = [
  {
    id: "CAM_MG_001",
    name: "MG Road Junction",
    lat: 12.9716,
    lng: 77.5946,
    status: "high",
    zone: "Central",
    vehicleCount: 847,
    avgSpeed: 18,
    congestion: 78,
  },
  {
    id: "CAM_SILK_001",
    name: "Silk Board Junction",
    lat: 12.9181,
    lng: 77.623,
    status: "severe",
    zone: "South",
    vehicleCount: 1234,
    avgSpeed: 12,
    congestion: 92,
  },
  {
    id: "CAM_YESP_001",
    name: "Yeswanthpur Circle",
    lat: 13.028,
    lng: 77.5415,
    status: "medium",
    zone: "North",
    vehicleCount: 654,
    avgSpeed: 28,
    congestion: 58,
  },
  {
    id: "CAM_KOWH_001",
    name: "Koramangala 80ft Road",
    lat: 12.9352,
    lng: 77.6197,
    status: "high",
    zone: "South",
    vehicleCount: 923,
    avgSpeed: 16,
    congestion: 82,
  },
  {
    id: "CAM_INDR_001",
    name: "Indiranagar 100ft Road",
    lat: 12.9784,
    lng: 77.6408,
    status: "medium",
    zone: "East",
    vehicleCount: 567,
    avgSpeed: 30,
    congestion: 52,
  },
  {
    id: "CAM_ELEC_001",
    name: "Electronic City Phase 1",
    lat: 12.841,
    lng: 77.677,
    status: "low",
    zone: "South",
    vehicleCount: 432,
    avgSpeed: 38,
    congestion: 35,
  },
  {
    id: "CAM_WHITE_001",
    name: "Whitefield Main Road",
    lat: 12.9698,
    lng: 77.75,
    status: "medium",
    zone: "East",
    vehicleCount: 678,
    avgSpeed: 32,
    congestion: 55,
  },
  {
    id: "CAM_HOSA_001",
    name: "Hosur Road Tollgate",
    lat: 12.818,
    lng: 77.682,
    status: "low",
    zone: "South",
    vehicleCount: 398,
    avgSpeed: 42,
    congestion: 28,
  },
  {
    id: "CAM_MYSORE_001",
    name: "Mysore Road Kengeri",
    lat: 12.908,
    lng: 77.485,
    status: "medium",
    zone: "West",
    vehicleCount: 543,
    avgSpeed: 35,
    congestion: 48,
  },
  {
    id: "CAM_BELLARY_001",
    name: "Bellary Road Hebbal",
    lat: 13.0358,
    lng: 77.597,
    status: "high",
    zone: "North",
    vehicleCount: 876,
    avgSpeed: 22,
    congestion: 72,
  },
]

const BANGALORE_CENTER = [12.9716, 77.5946]

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function EnhancedTrafficMap() {
  const { data: camerasData } = useSWR("/api/cameras", fetcher, { refreshInterval: 5000 })
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null)
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [mapType, setMapType] = useState<"roadmap" | "satellite">("roadmap")
  const [mapCenter, setMapCenter] = useState<[number, number]>(BANGALORE_CENTER as [number, number])
  const [mapZoom, setMapZoom] = useState(12)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "severe":
        return "#dc2626"
      case "high":
        return "#f59e0b"
      case "medium":
        return "#3b82f6"
      case "low":
        return "#10b981"
      default:
        return "#6b7280"
    }
  }

  const handleZoomIn = () => {
    setMapZoom((prev) => Math.min(prev + 1, 18))
  }

  const handleZoomOut = () => {
    setMapZoom((prev) => Math.max(prev - 1, 8))
  }

  const handleRecenter = () => {
    setMapCenter(BANGALORE_CENTER as [number, number])
    setMapZoom(12)
  }

  const handleCameraClick = (camera: (typeof CAMERA_LOCATIONS)[0]) => {
    setSelectedCamera(camera.id)
    setMapCenter([camera.lat, camera.lng])
    setMapZoom(15)
  }

  const handleZoneClick = (zoneId: string) => {
    setSelectedZone(zoneId === selectedZone ? null : zoneId)
  }

  const selectedCameraData = CAMERA_LOCATIONS.find((c) => c.id === selectedCamera)
  const selectedZoneData = TRAFFIC_ZONES.find((z) => z.id === selectedZone)

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Real-Time Traffic Monitoring - Bangalore</CardTitle>
            <CardDescription>Live AI-powered traffic analysis across 15 strategic locations</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMapType(mapType === "roadmap" ? "satellite" : "roadmap")}
            >
              <Layers className="h-4 w-4 mr-2" />
              {mapType === "roadmap" ? "Satellite" : "Map"}
            </Button>
            <Button variant="outline" size="icon" onClick={handleZoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleZoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleRecenter}>
              <Navigation className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Traffic Zones Overview */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {TRAFFIC_ZONES.map((zone) => (
              <button
                key={zone.id}
                onClick={() => handleZoneClick(zone.id)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${selectedZone === zone.id
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
                  }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">{zone.name}</span>
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: zone.color }} />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-xs">
                    <Car className="h-3 w-3" />
                    <span className="font-semibold">{zone.vehiclesTracked.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <TrendingUp className="h-3 w-3" />
                    <span>{zone.avgCongestion}% congestion</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Clock className="h-3 w-3" />
                    <span>{zone.avgSpeed} km/h avg</span>
                  </div>
                  {zone.incidents > 0 && (
                    <div className="flex items-center gap-1 text-xs text-destructive">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{zone.incidents} incidents</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Selected Zone Details */}
          {selectedZoneData && (
            <div className="p-4 bg-accent rounded-lg border">
              <h4 className="font-semibold mb-3">{selectedZoneData.name} - Detailed Statistics</h4>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Vehicles Tracked</p>
                  <p className="text-xl font-bold">{selectedZoneData.vehiclesTracked.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Avg Congestion</p>
                  <p className="text-xl font-bold">{selectedZoneData.avgCongestion}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Avg Speed</p>
                  <p className="text-xl font-bold">{selectedZoneData.avgSpeed} km/h</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Incidents</p>
                  <p className="text-xl font-bold text-destructive">{selectedZoneData.incidents}</p>
                </div>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center gap-4 p-3 bg-accent rounded-lg">
            <span className="text-sm font-medium">Traffic Status:</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-success" />
                <span className="text-xs">Low</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-chart-2" />
                <span className="text-xs">Medium</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-warning" />
                <span className="text-xs">High</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-destructive" />
                <span className="text-xs">Severe</span>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="relative w-full h-[500px] bg-muted rounded-lg overflow-hidden border border-border z-0">
            <LeafletMap
              center={mapCenter}
              zoom={mapZoom}
              cameras={CAMERA_LOCATIONS}
              onCameraClick={handleCameraClick}
              mapType={mapType}
            />
          </div>

          {/* Camera Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {CAMERA_LOCATIONS.filter(
              (cam) => !selectedZone || TRAFFIC_ZONES.find((z) => z.id === selectedZone)?.cameras.includes(cam.id),
            ).map((camera) => (
              <Button
                key={camera.id}
                variant={selectedCamera === camera.id ? "default" : "outline"}
                size="sm"
                className="justify-start h-auto py-2 px-3"
                onClick={() => handleCameraClick(camera)}
              >
                <div className="flex items-start gap-2 w-full">
                  <Camera className="h-3 w-3 mt-0.5 shrink-0" />
                  <div className="flex-1 text-left">
                    <p className="text-xs font-medium truncate">{camera.name}</p>
                    <p className="text-xs text-muted-foreground">{camera.vehicleCount} vehicles</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`h-2 w-2 rounded-full p-0 shrink-0 ${camera.status === "severe"
                      ? "bg-destructive"
                      : camera.status === "high"
                        ? "bg-warning"
                        : camera.status === "medium"
                          ? "bg-chart-2"
                          : "bg-success"
                      }`}
                  />
                </div>
              </Button>
            ))}
          </div>

          {/* Selected Camera Details */}
          {selectedCameraData && (
            <div className="p-4 bg-accent rounded-lg border border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-lg">{selectedCameraData.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedCameraData.zone} Zone • Camera ID: {selectedCameraData.id}
                  </p>
                </div>
                <Badge
                  variant={
                    selectedCameraData.status === "severe"
                      ? "destructive"
                      : selectedCameraData.status === "high"
                        ? "default"
                        : "secondary"
                  }
                >
                  {selectedCameraData.status.toUpperCase()}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2 p-2 bg-background rounded">
                  <Car className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Vehicles</p>
                    <p className="text-sm font-bold">{selectedCameraData.vehicleCount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2 bg-background rounded">
                  <Clock className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Avg Speed</p>
                    <p className="text-sm font-bold">{selectedCameraData.avgSpeed} km/h</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2 bg-background rounded">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Congestion</p>
                    <p className="text-sm font-bold">{selectedCameraData.congestion}%</p>
                  </div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="w-full mt-3 bg-transparent">
                <Maximize2 className="h-4 w-4 mr-2" />
                View Live Camera Feed
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

declare global {
  interface Window {
    google: any
  }
}
