import { NextResponse } from "next/server"
import { optimizeSignalTiming } from "@/lib/ai-service"

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    // Use AI to optimize signal timing
    const optimization = await optimizeSignalTiming(id)

    return NextResponse.json({
      success: true,
      data: optimization,
      message: "Signal timing optimized successfully",
    })
  } catch (error: any) {
    console.error("[v0] Error optimizing signal:", error)
    return NextResponse.json({ success: false, error: "Failed to optimize signal timing" }, { status: 500 })
  }
}
