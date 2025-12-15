import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { EnhancedTrafficMap } from "@/components/enhanced-traffic-map"
import { LiveStatistics } from "@/components/live-statistics"
import { CameraFeeds } from "@/components/camera-feeds"
import { ActiveIncidents } from "@/components/active-incidents"
import { TrafficAnalytics } from "@/components/traffic-analytics"
import { SystemAlerts } from "@/components/system-alerts"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto p-4 space-y-4">
        <Suspense fallback={<LoadingSpinner />}>
          <LiveStatistics />
        </Suspense>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Map & Analytics */}
          <div className="lg:col-span-2 space-y-4">
            <Suspense fallback={<LoadingSpinner />}>
              <EnhancedTrafficMap />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
              <TrafficAnalytics />
            </Suspense>
          </div>

          {/* Right Column - Incidents & Alerts */}
          <div className="space-y-4">
            <Suspense fallback={<LoadingSpinner />}>
              <SystemAlerts />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
              <ActiveIncidents />
            </Suspense>
          </div>
        </div>

        {/* Camera Feeds */}
        <Suspense fallback={<LoadingSpinner />}>
          <CameraFeeds />
        </Suspense>
      </main>
    </div>
  )
}
