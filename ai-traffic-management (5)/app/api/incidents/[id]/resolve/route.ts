import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const result = await sql`
      UPDATE incidents
      SET 
        status = 'resolved',
        resolved_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ success: false, error: "Incident not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: result[0],
      message: "Incident resolved successfully",
    })
  } catch (error: any) {
    console.error("[v0] Error resolving incident:", error)
    return NextResponse.json({ success: false, error: "Failed to resolve incident" }, { status: 500 })
  }
}
