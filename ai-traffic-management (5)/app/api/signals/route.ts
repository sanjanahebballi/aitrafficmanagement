import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const zone = searchParams.get("zone")

    let signals

    if (zone) {
      signals = await sql`
        SELECT * FROM traffic_signals WHERE zone = ${zone}
      `
    } else {
      signals = await sql`
        SELECT * FROM traffic_signals
      `
    }

    return NextResponse.json({
      success: true,
      data: signals,
      count: signals.length,
    })
  } catch (error: any) {
    console.error("[v0] Error fetching signals:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch signals" }, { status: 500 })
  }
}
