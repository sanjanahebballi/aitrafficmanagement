"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import { generateTrafficData } from "@/lib/mock-data"

const vehicleTypeData = [
  { type: "Cars", count: 1687, color: "hsl(var(--chart-1))" },
  { type: "Motorcycles", count: 823, color: "hsl(var(--chart-2))" },
  { type: "Buses", count: 145, color: "hsl(var(--chart-3))" },
  { type: "Trucks", count: 112, color: "hsl(var(--chart-4))" },
  { type: "Autos", count: 80, color: "hsl(var(--chart-5))" },
]

const zonePerformanceData = [
  { zone: "North", congestion: 75, incidents: 2 },
  { zone: "South", congestion: 85, incidents: 4 },
  { zone: "East", congestion: 62, incidents: 1 },
  { zone: "West", congestion: 58, incidents: 1 },
  { zone: "Central", congestion: 70, incidents: 2 },
]

export function TrafficAnalytics() {
  const [trafficTrendData, setTrafficTrendData] = useState(() => generateTrafficData(24))
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficTrendData(generateTrafficData(24))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTrafficTrendData(generateTrafficData(24))
    setTimeout(() => setIsRefreshing(false), 500)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>AI Traffic Analytics</CardTitle>
            <CardDescription>Real-time insights and predictions powered by machine learning</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trends" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trends">Traffic Trends</TabsTrigger>
            <TabsTrigger value="vehicles">Vehicle Types</TabsTrigger>
            <TabsTrigger value="zones">Zone Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-4">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="vehicles"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    name="Vehicle Count"
                  />
                  <Line
                    type="monotone"
                    dataKey="congestion"
                    stroke="hsl(var(--chart-5))"
                    strokeWidth={2}
                    name="Congestion %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-accent rounded-lg">
                <p className="text-muted-foreground">Peak Hour</p>
                <p className="text-2xl font-bold">08:00 AM</p>
              </div>
              <div className="p-3 bg-accent rounded-lg">
                <p className="text-muted-foreground">Avg Daily Flow</p>
                <p className="text-2xl font-bold">42,847</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="vehicles" className="space-y-4">
            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, percent }) => `${type}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {vehicleTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {vehicleTypeData.map((vehicle) => (
                <div key={vehicle.type} className="p-2 bg-accent rounded-lg text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: vehicle.color }} />
                  <p className="text-xs font-medium">{vehicle.type}</p>
                  <p className="text-lg font-bold">{vehicle.count.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="zones" className="space-y-4">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zonePerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="zone" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="congestion" fill="hsl(var(--chart-2))" name="Congestion %" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="incidents" fill="hsl(var(--chart-5))" name="Active Incidents" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {zonePerformanceData.map((zone) => (
                <div key={zone.zone} className="p-2 bg-accent rounded-lg text-center">
                  <p className="text-xs font-medium mb-1">{zone.zone}</p>
                  <p
                    className={`text-lg font-bold ${
                      zone.congestion > 80 ? "text-destructive" : zone.congestion > 60 ? "text-warning" : "text-success"
                    }`}
                  >
                    {zone.congestion}%
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
