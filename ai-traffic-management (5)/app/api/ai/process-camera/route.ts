import { NextResponse } from "next/server"
import { processTrafficWithAI } from "@/lib/ai-service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { cameraId } = body

    if (!cameraId) {
      return NextResponse.json({ success: false, error: "Camera ID is required" }, { status: 400 })
    }

    console.log(`[v0] Processing camera ${cameraId} with AI`)

    // Process camera feed with AI
    const result = await processTrafficWithAI(cameraId)

    // If incidents detected, they're already stored in the database

    return NextResponse.json({
      success: true,
      data: result,
      message: "Camera feed processed successfully",
    })
  } catch (error: any) {
    console.error("[v0] Error processing camera with AI:", error)
    return NextResponse.json({ success: false, error: "Failed to process camera feed" }, { status: 500 })
  }
}
