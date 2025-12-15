import { NextResponse } from "next/server"
import { MOCK_ALERTS } from "@/lib/mock-data"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "active"
    const limit = searchParams.get("limit") || "20"

    const alerts = MOCK_ALERTS.filter((a) => a.status === status).slice(0, Number.parseInt(limit))

    return NextResponse.json({
      success: true,
      data: alerts,
      count: alerts.length,
    })
  } catch (error: any) {
    console.error("[v0] Error fetching alerts:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch alerts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { alert_type, severity, title, message, related_entity_id } = body

    // Mock creation
    const newAlert = {
      id: Math.random().toString(36).substring(7),
      alert_type,
      severity,
      title,
      message,
      related_entity_id,
      status: "active",
      created_at: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        success: true,
        data: newAlert,
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("[v0] Error creating alert:", error)
    return NextResponse.json({ success: false, error: "Failed to create alert" }, { status: 500 })
  }
}
