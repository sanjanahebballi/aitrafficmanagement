"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, MapPin, Navigation, ZoomIn, ZoomOut, Layers, Maximize2 } from "lucide-react"

// Bangalore camera locations
const CAMERA_LOCATIONS = [
  { id: "CAM_MG_001", name: "MG Road", lat: 12.9716, lng: 77.5946, status: "high", zone: "Central" },
  { id: "CAM_SILK_001", name: "Silk Board", lat: 12.9181, lng: 77.623, status: "severe", zone: "South" },
  { id: "CAM_YESP_001", name: "Yeswanthpur", lat: 13.028, lng: 77.5415, status: "medium", zone: "North" },
  { id: "CAM_KOWH_001", name: "Koramangala", lat: 12.9352, lng: 77.6197, status: "high", zone: "South" },
  { id: "CAM_INDR_001", name: "Indiranagar", lat: 12.9784, lng: 77.6408, status: "medium", zone: "East" },
  { id: "CAM_ELEC_001", name: "Electronic City", lat: 12.841, lng: 77.677, status: "low", zone: "South" },
  { id: "CAM_WHITE_001", name: "Whitefield", lat: 12.9698, lng: 77.75, status: "medium", zone: "East" },
  { id: "CAM_HOSA_001", name: "Hosur Road", lat: 12.818, lng: 77.682, status: "low", zone: "South" },
  { id: "CAM_MYSORE_001", name: "Mysore Road", lat: 12.908, lng: 77.485, status: "high", zone: "West" },
  { id: "CAM_BELLARY_001", name: "Bellary Road", lat: 13.0358, lng: 77.597, status: "severe", zone: "North" },
]

const BANGALORE_CENTER = { lat: 12.9716, lng: 77.5946 }

export function TrafficMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null)
  const [mapType, setMapType] = useState<"roadmap" | "satellite">("roadmap")
  const [zoom, setZoom] = useState(12)

  useEffect(() => {
    if (typeof window !== "undefined" && window.google && mapRef.current && !mapInstance.current) {
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: BANGALORE_CENTER,
        zoom: zoom,
        mapTypeId: mapType,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
        ],
      })

      // Add markers for each camera
      CAMERA_LOCATIONS.forEach((camera) => {
        const marker = new window.google.maps.Marker({
          position: { lat: camera.lat, lng: camera.lng },
          map: mapInstance.current,
          title: camera.name,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: getStatusColor(camera.status),
            fillOpacity: 0.8,
            strokeColor: "#fff",
            strokeWeight: 2,
          },
        })

        marker.addListener("click", () => {
          setSelectedCamera(camera.id)
          mapInstance.current.panTo({ lat: camera.lat, lng: camera.lng })
        })

        markersRef.current.push(marker)
      })
    }
  }, [])

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setMapTypeId(mapType)
    }
  }, [mapType])

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setZoom(zoom)
    }
  }, [zoom])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "severe":
        return "#ef4444"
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
    setZoom((prev) => Math.min(prev + 1, 20))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 1, 8))
  }

  const handleRecenter = () => {
    if (mapInstance.current) {
      mapInstance.current.panTo(BANGALORE_CENTER)
      setZoom(12)
    }
  }

  const handleCameraClick = (camera: (typeof CAMERA_LOCATIONS)[0]) => {
    setSelectedCamera(camera.id)
    if (mapInstance.current) {
      mapInstance.current.panTo({ lat: camera.lat, lng: camera.lng })
      mapInstance.current.setZoom(15)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Real-Time Traffic Map</CardTitle>
            <CardDescription>Bangalore Traffic Camera Network - 15 Active Locations</CardDescription>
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
          {/* Legend */}
          <div className="flex items-center gap-4 p-3 bg-accent rounded-lg">
            <span className="text-sm font-medium">Congestion Level:</span>
            <div className="flex items-center gap-2">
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
          <div className="relative w-full h-[500px] bg-muted rounded-lg overflow-hidden border border-border">
            {/* Google Maps will be rendered here */}
            <div ref={mapRef} className="w-full h-full" />

            {!window.google && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <img
                  src="/bangalore-traffic-map-with-markers.jpg"
                  alt="Bangalore Traffic Map"
                  className="w-full h-full object-cover opacity-80"
                />

                {/* Camera markers overlay */}
                {CAMERA_LOCATIONS.map((camera, index) => (
                  <div
                    key={camera.id}
                    className="absolute map-marker cursor-pointer"
                    style={{
                      left: `${20 + (index % 4) * 20}%`,
                      top: `${20 + Math.floor(index / 4) * 25}%`,
                    }}
                    onClick={() => handleCameraClick(camera)}
                  >
                    <div
                      className={`relative flex items-center justify-center h-8 w-8 rounded-full border-2 border-white shadow-lg transition-transform hover:scale-110 ${
                        camera.status === "severe"
                          ? "bg-destructive"
                          : camera.status === "high"
                            ? "bg-warning"
                            : camera.status === "medium"
                              ? "bg-chart-2"
                              : "bg-success"
                      } ${selectedCamera === camera.id ? "ring-4 ring-primary" : ""}`}
                    >
                      <Camera className="h-4 w-4 text-white" />
                      {camera.status === "severe" && (
                        <div className="absolute inset-0 rounded-full bg-destructive animate-ping opacity-75" />
                      )}
                    </div>
                    {selectedCamera === camera.id && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap bg-card border border-border rounded px-2 py-1 text-xs font-medium shadow-lg z-10">
                        {camera.name}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Camera List */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {CAMERA_LOCATIONS.map((camera) => (
              <Button
                key={camera.id}
                variant={selectedCamera === camera.id ? "default" : "outline"}
                size="sm"
                className="justify-start"
                onClick={() => handleCameraClick(camera)}
              >
                <MapPin className="h-3 w-3 mr-1" />
                <span className="truncate">{camera.name}</span>
                <Badge
                  variant="secondary"
                  className={`ml-auto h-2 w-2 rounded-full p-0 ${
                    camera.status === "severe"
                      ? "bg-destructive"
                      : camera.status === "high"
                        ? "bg-warning"
                        : camera.status === "medium"
                          ? "bg-chart-2"
                          : "bg-success"
                  }`}
                />
              </Button>
            ))}
          </div>

          {/* Selected Camera Info */}
          {selectedCamera && (
            <div className="p-4 bg-accent rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">{CAMERA_LOCATIONS.find((c) => c.id === selectedCamera)?.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {CAMERA_LOCATIONS.find((c) => c.id === selectedCamera)?.zone} Zone
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  <Maximize2 className="h-4 w-4 mr-2" />
                  View Live Feed
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Extend window type for Google Maps
declare global {
  interface Window {
    google: any
  }
}
