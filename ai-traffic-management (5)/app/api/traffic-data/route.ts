import { NextResponse } from "next/server"
import { generateTrafficData } from "@/lib/mock-data"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit") || "100"

    // Generate mock traffic data
    const trafficData = generateTrafficData(24).map(d => ({
      ...d,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      camera_id: "CAM_MG_001", // Mock camera ID
    })).slice(0, Number.parseInt(limit))

    return NextResponse.json({
      success: true,
      data: trafficData,
      count: trafficData.length,
    })
  } catch (error: any) {
    console.error("[v0] Error fetching traffic data:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch traffic data" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { camera_id, vehicle_count, avg_speed, congestion_level, density_score, lane_occupancy } = body

    const newData = {
      id: Math.random().toString(36).substring(7),
      camera_id,
      vehicle_count,
      avg_speed,
      congestion_level,
      density_score,
      lane_occupancy,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        success: true,
        data: newData,
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("[v0] Error creating traffic data:", error)
    return NextResponse.json({ success: false, error: "Failed to create traffic data" }, { status: 500 })
  }
}
