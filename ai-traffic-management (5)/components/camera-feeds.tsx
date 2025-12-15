"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Maximize2, Play, Pause, RotateCw } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function CameraFeeds() {
  const [selectedZone, setSelectedZone] = useState<string>("all")
  const [isPlaying, setIsPlaying] = useState(true)

  const { data: cameras, mutate } = useSWR("/api/cameras", fetcher, {
    refreshInterval: 5000, // Auto-refresh every 5 seconds
  })

  const cameraList = cameras?.data || []
  const filteredFeeds =
    selectedZone === "all" ? cameraList : cameraList.filter((feed: any) => feed.zone === selectedZone)

  const handleRefresh = () => {
    mutate()
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Live Camera Feeds</CardTitle>
            <CardDescription>Real-time traffic monitoring from all zones</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePlayPause}>
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Pause All
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Play All
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RotateCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedZone}>
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Zones</TabsTrigger>
            <TabsTrigger value="North">North</TabsTrigger>
            <TabsTrigger value="South">South</TabsTrigger>
            <TabsTrigger value="East">East</TabsTrigger>
            <TabsTrigger value="West">West</TabsTrigger>
            <TabsTrigger value="Central">Central</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedZone} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFeeds.map((feed: any) => (
                <CameraFeedCard key={feed.camera_id} feed={feed} isPlaying={isPlaying} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function CameraFeedCard({ feed, isPlaying }: { feed: any; isPlaying: boolean }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "severe":
        return "destructive"
      case "high":
        return "warning"
      case "medium":
        return "secondary"
      case "low":
        return "success"
      default:
        return "secondary"
    }
  }

  const handleFullscreen = () => {
    console.log("[v0] Opening fullscreen for camera:", feed.camera_id)
    // In a real implementation, this would open a modal or new window
    alert(`Opening fullscreen view for ${feed.name}`)
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-3 pb-0">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-sm font-semibold">{feed.name}</CardTitle>
            <CardDescription className="text-xs">{feed.camera_id}</CardDescription>
          </div>
          <Badge variant={getStatusColor(feed.congestion_level) as any} className="text-xs capitalize">
            {feed.congestion_level}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-3">
        <div className="space-y-2">
          {/* Video Feed */}
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border border-border">
            {/* Simulated camera feed */}
            <img
              src={`https://placehold.co/480x320/1a1a1a/ffffff?text=${encodeURIComponent(feed.name)}`}
              alt={feed.name}
              className="w-full h-full object-cover"
            />

            {/* Overlay with AI detection boxes */}
            <div className="absolute inset-0">
              {/* Simulated vehicle detection boxes */}
              <div className="absolute top-[20%] left-[30%] w-[15%] h-[12%] border-2 border-primary rounded-sm" />
              <div className="absolute top-[40%] left-[50%] w-[18%] h-[15%] border-2 border-primary rounded-sm" />
              <div className="absolute top-[60%] left-[20%] w-[12%] h-[10%] border-2 border-success rounded-sm" />
            </div>

            {/* Live indicator */}
            {isPlaying && (
              <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-destructive/90 rounded text-xs font-medium text-destructive-foreground">
                <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                LIVE
              </div>
            )}

            {/* FPS Counter */}
            <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 rounded text-xs font-mono text-white">
              30 FPS
            </div>

            {/* Vehicle Count */}
            <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 rounded text-xs font-medium text-white">
              🚗 {feed.vehicle_count} vehicles
            </div>

            {/* Fullscreen button */}
            <Button
              size="icon"
              variant="secondary"
              className="absolute bottom-2 right-2 h-8 w-8"
              onClick={handleFullscreen}
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Camera Info */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="flex flex-col">
              <span className="text-muted-foreground">Zone</span>
              <span className="font-medium">{feed.zone}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Vehicles</span>
              <span className="font-medium">{feed.vehicle_count}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Speed</span>
              <span className="font-medium">{feed.avg_speed} km/h</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
