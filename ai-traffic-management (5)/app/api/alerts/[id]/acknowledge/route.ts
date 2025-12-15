import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { acknowledged_by = "System Admin" } = body

    const result = await sql`
      UPDATE system_alerts
      SET 
        status = 'acknowledged',
        acknowledged_at = CURRENT_TIMESTAMP,
        acknowledged_by = ${acknowledged_by}
      WHERE id = ${id}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ success: false, error: "Alert not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: result[0],
      message: "Alert acknowledged successfully",
    })
  } catch (error: any) {
    console.error("[v0] Error acknowledging alert:", error)
    return NextResponse.json({ success: false, error: "Failed to acknowledge alert" }, { status: 500 })
  }
}
