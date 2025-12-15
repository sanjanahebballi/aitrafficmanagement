import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const cameras = await sql`
      SELECT * FROM traffic_cameras WHERE camera_id = ${id}
    `

    if (cameras.length === 0) {
      return NextResponse.json({ success: false, error: "Camera not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: cameras[0],
    })
  } catch (error: any) {
    console.error("[v0] Error fetching camera:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch camera" }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status, feed_url } = body

    const result = await sql`
      UPDATE traffic_cameras
      SET 
        status = COALESCE(${status}, status),
        feed_url = COALESCE(${feed_url}, feed_url),
        updated_at = CURRENT_TIMESTAMP
      WHERE camera_id = ${id}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ success: false, error: "Camera not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: result[0],
    })
  } catch (error: any) {
    console.error("[v0] Error updating camera:", error)
    return NextResponse.json({ success: false, error: "Failed to update camera" }, { status: 500 })
  }
}
