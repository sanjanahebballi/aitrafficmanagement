"use client"

import { useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default marker icon
const iconRetinaUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png"
const iconUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png"
const shadowUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"

// Component to handle map interactions
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap()
    useEffect(() => {
        if (map) {
            map.setView(center, zoom)
        }
    }, [center, zoom, map])
    return null
}

interface LeafletMapProps {
    center: [number, number]
    zoom: number
    cameras: any[]
    onCameraClick: (camera: any) => void
    mapType: "roadmap" | "satellite"
}

export default function LeafletMap({ center, zoom, cameras, onCameraClick, mapType }: LeafletMapProps) {
    useEffect(() => {
        // Fix icons on mount
        delete (L.Icon.Default.prototype as any)._getIconUrl
        L.Icon.Default.mergeOptions({
            iconRetinaUrl,
            iconUrl,
            shadowUrl,
        })
    }, [])

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={true}
        >
            <MapController center={center} zoom={zoom} />
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url={mapType === "roadmap"
                    ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"}
            />
            {cameras.map((camera) => (
                <Marker
                    key={camera.id}
                    position={[camera.lat, camera.lng]}
                    eventHandlers={{
                        click: () => onCameraClick(camera),
                    }}
                >
                    <Popup>
                        <div className="p-2 min-w-[200px]">
                            <h3 className="font-semibold mb-2">{camera.name}</h3>
                            <div className="flex flex-col gap-1 text-sm">
                                <div>🚗 Vehicles: <strong>{camera.vehicleCount}</strong></div>
                                <div>⚡ Avg Speed: <strong>{camera.avgSpeed} km/h</strong></div>
                                <div>📊 Congestion: <strong>{camera.congestion}%</strong></div>
                                <div>📍 Zone: <strong>{camera.zone}</strong></div>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}
