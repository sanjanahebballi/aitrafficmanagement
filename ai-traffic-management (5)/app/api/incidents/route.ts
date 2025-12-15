import { NextResponse } from "next/server"
import { MOCK_INCIDENTS, MOCK_CAMERAS } from "@/lib/mock-data"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "active"
    const severity = searchParams.get("severity")

    // Use mock data with camera names joined
    let incidents = MOCK_INCIDENTS.map((incident) => {
      const camera = MOCK_CAMERAS.find((c) => c.camera_id === incident.camera_id)
      return {
        ...incident,
        camera_name: camera?.name || "Unknown",
        zone: camera?.zone || "Unknown",
      }
    }).filter((i) => i.status === status)

    if (severity) {
      incidents = incidents.filter((i) => i.severity === severity)
    }

    return NextResponse.json({
      success: true,
      data: incidents,
      count: incidents.length,
    })
  } catch (error: any) {
    console.error("[v0] Error fetching incidents:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch incidents" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { camera_id, incident_type, severity, description, latitude, longitude, ai_confidence } = body

    // Mock creation
    const newIncident = {
      id: Math.random().toString(36).substring(7),
      camera_id,
      incident_type,
      severity,
      description,
      latitude,
      longitude,
      ai_confidence,
      status: "active",
      detected_at: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        success: true,
        data: newIncident,
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("[v0] Error creating incident:", error)
    return NextResponse.json({ success: false, error: "Failed to create incident" }, { status: 500 })
  }
}
