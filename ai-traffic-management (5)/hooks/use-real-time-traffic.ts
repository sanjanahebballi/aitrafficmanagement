"use client"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useRealTimeTraffic(cameraId?: string, refreshInterval = 5000) {
  const endpoint = cameraId ? `/api/traffic-data?camera_id=${cameraId}&limit=1` : "/api/analytics/summary"

  const { data, error, mutate } = useSWR(endpoint, fetcher, {
    refreshInterval,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
  })

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    refresh: mutate,
  }
}

export function useIncidents(refreshInterval = 10000) {
  const { data, error, mutate } = useSWR("/api/incidents?status=active", fetcher, {
    refreshInterval,
    revalidateOnFocus: true,
  })

  return {
    incidents: data?.data || [],
    count: data?.count || 0,
    isLoading: !error && !data,
    isError: error,
    refresh: mutate,
  }
}

export function useAlerts(refreshInterval = 10000) {
  const { data, error, mutate } = useSWR("/api/alerts?status=active&limit=10", fetcher, {
    refreshInterval,
    revalidateOnFocus: true,
  })

  return {
    alerts: data?.data || [],
    count: data?.count || 0,
    isLoading: !error && !data,
    isError: error,
    refresh: mutate,
  }
}

export function useCameras() {
  const { data, error, mutate } = useSWR("/api/cameras", fetcher, {
    refreshInterval: 30000, // Cameras don't change often
    revalidateOnFocus: false,
  })

  return {
    cameras: data?.data || [],
    count: data?.count || 0,
    isLoading: !error && !data,
    isError: error,
    refresh: mutate,
  }
}
