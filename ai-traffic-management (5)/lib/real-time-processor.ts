"use server"

import { sql } from "./db"
import { processTrafficWithAI } from "./ai-service"

/**
 * Real-time Traffic Monitoring System
 * Processes camera feeds and updates database continuously
 */

export class RealTimeTrafficMonitor {
  private isRunning = false
  private intervalMs = 5000 // Process every 5 seconds

  async startMonitoring() {
    if (this.isRunning) {
      console.log("[v0] Monitor already running")
      return
    }

    this.isRunning = true
    console.log("[v0] Starting real-time traffic monitoring...")

    // Process all cameras continuously
    this.processCameras()
  }

  async stopMonitoring() {
    this.isRunning = false
    console.log("[v0] Stopping real-time traffic monitoring...")
  }

  private async processCameras() {
    while (this.isRunning) {
      try {
        // Get all active cameras
        const cameras = await sql`
          SELECT camera_id FROM traffic_cameras WHERE status = 'active'
        `

        // Process each camera with AI
        for (const camera of cameras) {
          await this.processCamera(camera.camera_id)
        }

        // Wait before next cycle
        await new Promise((resolve) => setTimeout(resolve, this.intervalMs))
      } catch (error) {
        console.error("[v0] Error in monitoring cycle:", error)
        await new Promise((resolve) => setTimeout(resolve, this.intervalMs))
      }
    }
  }

  private async processCamera(cameraId: string) {
    try {
      console.log(`[v0] Processing camera: ${cameraId}`)

      // Process with AI
      const analysis = await processTrafficWithAI(cameraId)

      // Check for incidents
      if (analysis.incidents && analysis.incidents.length > 0) {
        for (const incident of analysis.incidents) {
          await this.createIncident(cameraId, incident)
        }
      }

      // Update camera status based on congestion
      if (analysis.congestionLevel === "severe") {
        await this.createAlert(cameraId, analysis)
      }
    } catch (error) {
      console.error(`[v0] Error processing camera ${cameraId}:`, error)
    }
  }

  private async createIncident(cameraId: string, incident: any) {
    try {
      // Check if similar incident already exists
      const existing = await sql`
        SELECT id FROM incidents
        WHERE camera_id = ${cameraId}
        AND incident_type = ${incident.type}
        AND status = 'active'
        AND detected_at > NOW() - INTERVAL '30 minutes'
      `

      if (existing.length > 0) {
        console.log(`[v0] Incident already exists for ${cameraId}`)
        return
      }

      // Get camera location
      const camera = await sql`
        SELECT latitude, longitude FROM traffic_cameras WHERE camera_id = ${cameraId}
      `

      if (camera.length === 0) return

      await sql`
        INSERT INTO incidents (
          camera_id, incident_type, severity, description,
          latitude, longitude, ai_confidence, status
        ) VALUES (
          ${cameraId}, ${incident.type}, ${incident.severity},
          ${incident.description}, ${camera[0].latitude}, ${camera[0].longitude},
          ${incident.confidence * 100}, 'active'
        )
      `

      console.log(`[v0] Created incident for ${cameraId}: ${incident.type}`)
    } catch (error) {
      console.error(`[v0] Error creating incident:`, error)
    }
  }

  private async createAlert(cameraId: string, analysis: any) {
    try {
      await sql`
        INSERT INTO system_alerts (
          alert_type, severity, title, message, related_entity_id, status
        ) VALUES (
          'system', 'high',
          'Severe Congestion Detected',
          ${`High congestion at ${cameraId} - ${analysis.vehicleCount} vehicles detected`},
          ${cameraId}, 'active'
        )
      `
    } catch (error) {
      console.error(`[v0] Error creating alert:`, error)
    }
  }
}

// Export singleton instance
export const trafficMonitor = new RealTimeTrafficMonitor()
