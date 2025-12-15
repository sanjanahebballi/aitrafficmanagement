import { NextResponse } from "next/server"
import { getTrafficPrediction } from "@/lib/ai-service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { cameraId, hoursAhead = 1 } = body

    if (!cameraId) {
      return NextResponse.json({ success: false, error: "Camera ID is required" }, { status: 400 })
    }

    const prediction = await getTrafficPrediction(cameraId, hoursAhead)

    return NextResponse.json({
      success: true,
      data: prediction,
    })
  } catch (error: any) {
    console.error("[v0] Error generating prediction:", error)
    return NextResponse.json({ success: false, error: "Failed to generate prediction" }, { status: 500 })
  }
}
