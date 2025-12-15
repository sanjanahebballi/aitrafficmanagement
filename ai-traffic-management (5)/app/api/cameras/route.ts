import { NextResponse } from "next/server"
import { MOCK_CAMERAS } from "@/lib/mock-data"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const zone = searchParams.get("zone")
    const status = searchParams.get("status")

    let cameras = MOCK_CAMERAS

    if (zone) {
      cameras = cameras.filter((c) => c.zone === zone)
    }
    if (status) {
      cameras = cameras.filter((c) => c.status === status)
    }

    return NextResponse.json({
      success: true,
      data: cameras,
      count: cameras.length,
    })
  } catch (error: any) {
    console.error("[v0] Error fetching cameras:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch cameras" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { camera_id, name, location, latitude, longitude, zone, feed_url } = body

    // Mock creation
    const newCamera = {
      id: Math.random().toString(36).substring(7),
      camera_id,
      name,
      location,
      latitude,
      longitude,
      zone,
      feed_url,
      status: "active",
      congestion_level: "low",
      vehicle_count: 0,
      avg_speed: 0,
    }

    return NextResponse.json(
      {
        success: true,
        data: newCamera,
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("[v0] Error creating camera:", error)
    return NextResponse.json({ success: false, error: "Failed to create camera" }, { status: 500 })
  }
}
