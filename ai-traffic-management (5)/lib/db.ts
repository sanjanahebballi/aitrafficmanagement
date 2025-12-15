// Database connection utility using native PostgreSQL
import { neon } from "@neondatabase/serverless"

// Initialize the database connection
// In production, this would use NEON or Supabase connection string
export const sql = neon(process.env.DATABASE_URL || "")

// Helper types for our database tables
export interface TrafficCamera {
  id: string
  camera_id: string
  name: string
  location: string
  latitude: number
  longitude: number
  status: "active" | "inactive" | "maintenance"
  feed_url?: string
  zone: string
  created_at: Date
  updated_at: Date
}

export interface TrafficData {
  id: string
  camera_id: string
  timestamp: Date
  vehicle_count: number
  avg_speed: number
  congestion_level: "low" | "medium" | "high" | "severe"
  density_score: number
  lane_occupancy?: any
  weather_condition?: string
  visibility?: string
}

export interface Incident {
  id: string
  camera_id: string
  incident_type: string
  severity: "low" | "medium" | "high" | "critical"
  description: string
  latitude: number
  longitude: number
  status: "active" | "resolved" | "investigating"
  detected_at: Date
  resolved_at?: Date
  ai_confidence: number
  snapshot_url?: string
}

export interface TrafficSignal {
  id: string
  signal_id: string
  name: string
  latitude: number
  longitude: number
  current_phase?: string
  mode: "auto" | "manual" | "adaptive"
  timing_config?: any
  zone: string
  status: string
  last_updated: Date
}

export interface SystemAlert {
  id: string
  alert_type: string
  severity: "low" | "medium" | "high" | "critical"
  title: string
  message: string
  related_entity_id?: string
  status: "active" | "acknowledged" | "resolved"
  created_at: Date
  acknowledged_at?: Date
}
