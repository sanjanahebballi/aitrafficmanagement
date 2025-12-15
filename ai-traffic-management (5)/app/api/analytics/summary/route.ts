import { NextResponse } from "next/server"
import { MOCK_CAMERAS, MOCK_INCIDENTS } from "@/lib/mock-data"

export async function GET(request: Request) {
  try {
    // Calculate from mock data
    const cameraStats = {
      total_cameras: MOCK_CAMERAS.length,
      active_cameras: MOCK_CAMERAS.filter((c) => c.status === "active").length,
    }

    const activeIncidents = MOCK_INCIDENTS.filter((i) => i.status === "active")
    const incidentStats = {
      total_incidents: activeIncidents.length,
      critical_incidents: activeIncidents.filter((i) => i.severity === "critical").length,
      high_incidents: activeIncidents.filter((i) => i.severity === "high").length,
    }

    const trafficStats = {
      total_vehicles: MOCK_CAMERAS.reduce((sum, c) => sum + c.vehicle_count, 0),
      avg_congestion:
        MOCK_CAMERAS.reduce((sum, c) => {
          const level = { low: 25, medium: 50, high: 75, severe: 95 }
          return sum + level[c.congestion_level]
        }, 0) / MOCK_CAMERAS.length,
      avg_speed: MOCK_CAMERAS.reduce((sum, c) => sum + c.avg_speed, 0) / MOCK_CAMERAS.length,
    }

    const vehicleClassification = [
      { vehicle_type: "Car", total: 1234 },
      { vehicle_type: "Motorcycle", total: 567 },
      { vehicle_type: "Bus", total: 89 },
      { vehicle_type: "Truck", total: 145 },
    ]

    return NextResponse.json({
      success: true,
      data: {
        cameras: cameraStats,
        incidents: incidentStats,
        traffic: trafficStats,
        vehicleTypes: vehicleClassification || [],
      },
    })
  } catch (error: any) {
    console.error("[v0] Error fetching analytics:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch analytics" }, { status: 500 })
  }
}
