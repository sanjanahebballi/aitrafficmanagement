/**
 * WebSocket Server for Real-time Updates
 * In production, this would use a WebSocket library or service like Pusher/Ably
 * For this demo, we'll simulate real-time updates with polling
 */

export interface TrafficUpdate {
  type: "traffic_data" | "incident" | "alert" | "camera_status"
  timestamp: Date
  data: any
}

export class WebSocketManager {
  private static instance: WebSocketManager
  private subscribers: Map<string, Set<(update: TrafficUpdate) => void>> = new Map()

  static getInstance() {
    if (!WebSocketManager.instance) {
      WebSocketManager.instance = new WebSocketManager()
    }
    return WebSocketManager.instance
  }

  subscribe(channel: string, callback: (update: TrafficUpdate) => void) {
    if (!this.subscribers.has(channel)) {
      this.subscribers.set(channel, new Set())
    }
    this.subscribers.get(channel)!.add(callback)

    return () => {
      this.subscribers.get(channel)?.delete(callback)
    }
  }

  broadcast(channel: string, update: TrafficUpdate) {
    const subscribers = this.subscribers.get(channel)
    if (subscribers) {
      subscribers.forEach((callback) => callback(update))
    }
  }

  broadcastToAll(update: TrafficUpdate) {
    this.subscribers.forEach((subscribers) => {
      subscribers.forEach((callback) => callback(update))
    })
  }
}

export const wsManager = WebSocketManager.getInstance()
