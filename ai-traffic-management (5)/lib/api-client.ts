// API Client for frontend components
// Provides typed methods for all API endpoints

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "/api"

export class TrafficAPIClient {
  private static async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "API request failed")
    }

    return data
  }

  // Cameras
  static async getCameras(zone?: string) {
    const query = zone ? `?zone=${zone}` : ""
    return this.request<{
      success: boolean
      data: any[]
      count: number
    }>(`/cameras${query}`)
  }

  static async getCamera(cameraId: string) {
    return this.request<{ success: boolean; data: any }>(`/cameras/${cameraId}`)
  }

  static async updateCamera(cameraId: string, updates: any) {
    return this.request<{ success: boolean; data: any }>(`/cameras/${cameraId}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    })
  }

  // Traffic Data
  static async getTrafficData(cameraId?: string, limit = 100) {
    const query = new URLSearchParams()
    if (cameraId) query.append("camera_id", cameraId)
    query.append("limit", limit.toString())

    return this.request<{ success: boolean; data: any[]; count: number }>(`/traffic-data?${query}`)
  }

  static async recordTrafficData(data: any) {
    return this.request<{ success: boolean; data: any }>("/traffic-data", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Incidents
  static async getIncidents(status = "active", severity?: string) {
    const query = new URLSearchParams({ status })
    if (severity) query.append("severity", severity)

    return this.request<{ success: boolean; data: any[]; count: number }>(`/incidents?${query}`)
  }

  static async reportIncident(incident: any) {
    return this.request<{ success: boolean; data: any }>("/incidents", {
      method: "POST",
      body: JSON.stringify(incident),
    })
  }

  static async resolveIncident(incidentId: string) {
    return this.request<{ success: boolean; message: string }>(`/incidents/${incidentId}/resolve`, { method: "POST" })
  }

  // Signals
  static async getSignals(zone?: string) {
    const query = zone ? `?zone=${zone}` : ""
    return this.request<{ success: boolean; data: any[]; count: number }>(`/signals${query}`)
  }

  static async optimizeSignal(signalId: string) {
    return this.request<{ success: boolean; data: any; message: string }>(`/signals/${signalId}/optimize`, {
      method: "POST",
    })
  }

  // AI Processing
  static async processCameraFeed(cameraId: string) {
    return this.request<{ success: boolean; data: any; message: string }>("/ai/process-camera", {
      method: "POST",
      body: JSON.stringify({ cameraId }),
    })
  }

  static async predictTraffic(cameraId: string, hoursAhead = 1) {
    return this.request<{ success: boolean; data: any }>("/ai/predict", {
      method: "POST",
      body: JSON.stringify({ cameraId, hoursAhead }),
    })
  }

  // Analytics
  static async getAnalyticsSummary() {
    return this.request<{ success: boolean; data: any }>("/analytics/summary")
  }

  // Alerts
  static async getAlerts(status = "active", limit = 20) {
    const query = new URLSearchParams({ status, limit: limit.toString() })
    return this.request<{ success: boolean; data: any[]; count: number }>(`/alerts?${query}`)
  }

  static async createAlert(alert: any) {
    return this.request<{ success: boolean; data: any }>("/alerts", {
      method: "POST",
      body: JSON.stringify(alert),
    })
  }

  static async acknowledgeAlert(alertId: string, acknowledgedBy?: string) {
    return this.request<{ success: boolean; data: any; message: string }>(`/alerts/${alertId}/acknowledge`, {
      method: "POST",
      body: JSON.stringify({ acknowledged_by: acknowledgedBy }),
    })
  }
}
