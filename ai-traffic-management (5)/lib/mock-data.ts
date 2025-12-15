// Mock data generator for development and demo purposes
// This allows the app to work without database setup

export interface CameraData {
  id: string
  camera_id: string
  name: string
  location: string
  latitude: number
  longitude: number
  status: "active" | "inactive" | "maintenance"
  feed_url?: string
  zone: string
  congestion_level: "low" | "medium" | "high" | "severe"
  vehicle_count: number
  avg_speed: number
}

export interface IncidentData {
  id: string
  camera_id: string
  incident_type: string
  severity: "low" | "medium" | "high" | "critical"
  description: string
  latitude: number
  longitude: number
  status: "active" | "resolved" | "investigating"
  detected_at: string
  ai_confidence: number
}

export interface AlertData {
  id: string
  alert_type: string
  severity: "low" | "medium" | "high" | "critical"
  title: string
  message: string
  status: "active" | "acknowledged" | "resolved"
  created_at: string
}

export const MOCK_CAMERAS: CameraData[] = [
  {
    id: "1",
    camera_id: "CAM_MG_001",
    name: "MG Road Junction",
    location: "MG Road",
    latitude: 12.9716,
    longitude: 77.5946,
    status: "active",
    zone: "Central",
    congestion_level: "high",
    vehicle_count: 145,
    avg_speed: 25,
    feed_url: "/api/camera-feed/CAM_MG_001",
  },
  {
    id: "2",
    camera_id: "CAM_SILK_001",
    name: "Silk Board Junction",
    location: "Silk Board",
    latitude: 12.9181,
    longitude: 77.623,
    status: "active",
    zone: "South",
    congestion_level: "severe",
    vehicle_count: 278,
    avg_speed: 15,
    feed_url: "/api/camera-feed/CAM_SILK_001",
  },
  {
    id: "3",
    camera_id: "CAM_YESP_001",
    name: "Yeswanthpur Circle",
    location: "Yeswanthpur",
    latitude: 13.028,
    longitude: 77.5415,
    status: "active",
    zone: "North",
    congestion_level: "medium",
    vehicle_count: 98,
    avg_speed: 35,
    feed_url: "/api/camera-feed/CAM_YESP_001",
  },
  {
    id: "4",
    camera_id: "CAM_KOWH_001",
    name: "Koramangala 80ft Road",
    location: "Koramangala",
    latitude: 12.9352,
    longitude: 77.6197,
    status: "active",
    zone: "South",
    congestion_level: "high",
    vehicle_count: 156,
    avg_speed: 28,
    feed_url: "/api/camera-feed/CAM_KOWH_001",
  },
  {
    id: "5",
    camera_id: "CAM_INDR_001",
    name: "Indiranagar 100ft Road",
    location: "Indiranagar",
    latitude: 12.9784,
    longitude: 77.6408,
    status: "active",
    zone: "East",
    congestion_level: "medium",
    vehicle_count: 112,
    avg_speed: 32,
    feed_url: "/api/camera-feed/CAM_INDR_001",
  },
  {
    id: "6",
    camera_id: "CAM_ELEC_001",
    name: "Electronic City Flyover",
    location: "Electronic City",
    latitude: 12.841,
    longitude: 77.677,
    status: "active",
    zone: "South",
    congestion_level: "low",
    vehicle_count: 89,
    avg_speed: 45,
    feed_url: "/api/camera-feed/CAM_ELEC_001",
  },
  {
    id: "7",
    camera_id: "CAM_WHITE_001",
    name: "Whitefield Main Road",
    location: "Whitefield",
    latitude: 12.9698,
    longitude: 77.75,
    status: "active",
    zone: "East",
    congestion_level: "medium",
    vehicle_count: 134,
    avg_speed: 30,
    feed_url: "/api/camera-feed/CAM_WHITE_001",
  },
  {
    id: "8",
    camera_id: "CAM_HOSA_001",
    name: "Hosur Road Toll",
    location: "Hosur Road",
    latitude: 12.818,
    longitude: 77.682,
    status: "active",
    zone: "South",
    congestion_level: "low",
    vehicle_count: 76,
    avg_speed: 50,
    feed_url: "/api/camera-feed/CAM_HOSA_001",
  },
  {
    id: "9",
    camera_id: "CAM_MYSORE_001",
    name: "Mysore Road Flyover",
    location: "Mysore Road",
    latitude: 12.908,
    longitude: 77.485,
    status: "active",
    zone: "West",
    congestion_level: "high",
    vehicle_count: 167,
    avg_speed: 22,
    feed_url: "/api/camera-feed/CAM_MYSORE_001",
  },
  {
    id: "10",
    camera_id: "CAM_BELLARY_001",
    name: "Bellary Road",
    location: "Bellary Road",
    latitude: 13.0358,
    longitude: 77.597,
    status: "active",
    zone: "North",
    congestion_level: "severe",
    vehicle_count: 245,
    avg_speed: 18,
    feed_url: "/api/camera-feed/CAM_BELLARY_001",
  },
  {
    id: "11",
    camera_id: "CAM_BANASHANKARI_001",
    name: "Banashankari Temple Junction",
    location: "Banashankari",
    latitude: 12.925,
    longitude: 77.5431,
    status: "active",
    zone: "South",
    congestion_level: "medium",
    vehicle_count: 118,
    avg_speed: 30,
    feed_url: "/api/camera-feed/CAM_BANASHANKARI_001",
  },
  {
    id: "12",
    camera_id: "CAM_JAYANAGAR_001",
    name: "Jayanagar 4th Block",
    location: "Jayanagar",
    latitude: 12.925,
    longitude: 77.5833,
    status: "active",
    zone: "South",
    congestion_level: "low",
    vehicle_count: 82,
    avg_speed: 40,
    feed_url: "/api/camera-feed/CAM_JAYANAGAR_001",
  },
  {
    id: "13",
    camera_id: "CAM_HEBBAL_001",
    name: "Hebbal Flyover",
    location: "Hebbal",
    latitude: 13.0358,
    longitude: 77.5971,
    status: "active",
    zone: "North",
    congestion_level: "high",
    vehicle_count: 189,
    avg_speed: 25,
    feed_url: "/api/camera-feed/CAM_HEBBAL_001",
  },
  {
    id: "14",
    camera_id: "CAM_OUTER_RING_001",
    name: "Outer Ring Road - Marathahalli",
    location: "Marathahalli",
    latitude: 12.9591,
    longitude: 77.6974,
    status: "active",
    zone: "East",
    congestion_level: "severe",
    vehicle_count: 298,
    avg_speed: 12,
    feed_url: "/api/camera-feed/CAM_OUTER_RING_001",
  },
  {
    id: "15",
    camera_id: "CAM_AIRPORT_001",
    name: "Airport Road",
    location: "Airport Road",
    latitude: 13.1986,
    longitude: 77.7066,
    status: "active",
    zone: "North",
    congestion_level: "medium",
    vehicle_count: 145,
    avg_speed: 38,
    feed_url: "/api/camera-feed/CAM_AIRPORT_001",
  },
]

export const MOCK_INCIDENTS: IncidentData[] = [
  {
    id: "1",
    camera_id: "CAM_SILK_001",
    incident_type: "Accident",
    severity: "critical",
    description: "Multi-vehicle collision blocking 2 lanes",
    latitude: 12.9181,
    longitude: 77.623,
    status: "active",
    detected_at: new Date(Date.now() - 15 * 60000).toISOString(),
    ai_confidence: 0.95,
  },
  {
    id: "2",
    camera_id: "CAM_BELLARY_001",
    incident_type: "Vehicle Breakdown",
    severity: "high",
    description: "Heavy truck breakdown causing congestion",
    latitude: 13.0358,
    longitude: 77.597,
    status: "investigating",
    detected_at: new Date(Date.now() - 30 * 60000).toISOString(),
    ai_confidence: 0.88,
  },
  {
    id: "3",
    camera_id: "CAM_MG_001",
    incident_type: "Traffic Violation",
    severity: "medium",
    description: "Multiple vehicles running red light",
    latitude: 12.9716,
    longitude: 77.5946,
    status: "active",
    detected_at: new Date(Date.now() - 5 * 60000).toISOString(),
    ai_confidence: 0.92,
  },
]

export const MOCK_ALERTS: AlertData[] = [
  {
    id: "1",
    alert_type: "System",
    severity: "critical",
    title: "High Congestion Alert",
    message: "Silk Board Junction showing severe congestion. Consider route diversion.",
    status: "active",
    created_at: new Date(Date.now() - 10 * 60000).toISOString(),
  },
  {
    id: "2",
    alert_type: "Incident",
    severity: "high",
    title: "Accident Detected",
    message: "Multi-vehicle accident on Silk Board. Emergency services notified.",
    status: "acknowledged",
    created_at: new Date(Date.now() - 20 * 60000).toISOString(),
  },
  {
    id: "3",
    alert_type: "Weather",
    severity: "medium",
    title: "Heavy Rain Warning",
    message: "Heavy rainfall expected in next 2 hours. Traffic slowdown anticipated.",
    status: "active",
    created_at: new Date(Date.now() - 45 * 60000).toISOString(),
  },
  {
    id: "4",
    alert_type: "System",
    severity: "low",
    title: "Signal Optimization Complete",
    message: "MG Road signal timing optimized based on AI predictions.",
    status: "resolved",
    created_at: new Date(Date.now() - 60 * 60000).toISOString(),
  },
]

// Generate random traffic data for analytics
export function generateTrafficData(hours = 24) {
  const data = []
  const now = new Date()

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    const hour = time.getHours()

    // Peak hours: 8-10 AM and 6-8 PM
    let baseTraffic = 100
    if ((hour >= 8 && hour <= 10) || (hour >= 18 && hour <= 20)) {
      baseTraffic = 250
    } else if ((hour >= 11 && hour <= 17) || (hour >= 21 && hour <= 23)) {
      baseTraffic = 180
    }

    data.push({
      time: time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      vehicles: Math.floor(baseTraffic + Math.random() * 50),
      avgSpeed: Math.floor(25 + Math.random() * 20),
      congestion: Math.floor(40 + (baseTraffic / 300) * 60),
    })
  }

  return data
}

// Update mock data with simulated real-time changes
export function updateMockData() {
  MOCK_CAMERAS.forEach((camera) => {
    // Randomly update vehicle counts and speeds
    const change = Math.floor(Math.random() * 20) - 10
    camera.vehicle_count = Math.max(50, camera.vehicle_count + change)
    camera.avg_speed = Math.max(10, Math.min(60, camera.avg_speed + (Math.random() * 6 - 3)))

    // Update congestion level based on vehicle count
    if (camera.vehicle_count > 250) camera.congestion_level = "severe"
    else if (camera.vehicle_count > 180) camera.congestion_level = "high"
    else if (camera.vehicle_count > 120) camera.congestion_level = "medium"
    else camera.congestion_level = "low"
  })
}
