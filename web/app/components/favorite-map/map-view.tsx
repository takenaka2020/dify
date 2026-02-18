'use client'

import type { FC } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet'
import type { FavoriteLocation, LocationCategory } from './types'
import { CATEGORY_CONFIG } from './types'

import 'leaflet/dist/leaflet.css'

function createCategoryIcon(category: LocationCategory): L.DivIcon {
  const config = CATEGORY_CONFIG[category]
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background: ${config.color};
      width: 36px;
      height: 36px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">
      <span style="transform: rotate(45deg); font-size: 16px;">${config.emoji}</span>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  })
}

interface ClickHandlerProps {
  onMapClick: (lat: number, lng: number) => void
  isAdding: boolean
}

const ClickHandler: FC<ClickHandlerProps> = ({ onMapClick, isAdding }) => {
  useMapEvents({
    click(e) {
      if (isAdding)
        onMapClick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

interface MapViewProps {
  locations: FavoriteLocation[]
  isAdding: boolean
  onMapClick: (lat: number, lng: number) => void
  onSelectLocation: (location: FavoriteLocation) => void
  selectedLocationId?: string
  onDeleteLocation: (id: string) => void
}

const MapView: FC<MapViewProps> = ({
  locations,
  isAdding,
  onMapClick,
  onSelectLocation,
  selectedLocationId,
  onDeleteLocation,
}) => {
  const mapRef = useRef<L.Map | null>(null)
  const [mapReady, setMapReady] = useState(false)

  const iconCache = useMemo(() => {
    const cache: Partial<Record<LocationCategory, L.DivIcon>> = {}
    for (const key of Object.keys(CATEGORY_CONFIG) as LocationCategory[])
      cache[key] = createCategoryIcon(key)
    return cache
  }, [])

  const flyToLocation = useCallback((loc: FavoriteLocation) => {
    if (mapRef.current)
      mapRef.current.flyTo([loc.lat, loc.lng], 14, { duration: 0.8 })
  }, [])

  useEffect(() => {
    if (selectedLocationId && mapReady) {
      const loc = locations.find(l => l.id === selectedLocationId)
      if (loc)
        flyToLocation(loc)
    }
  }, [selectedLocationId, mapReady, locations, flyToLocation])

  return (
    <div className={`relative w-full h-full ${isAdding ? 'cursor-crosshair' : ''}`}>
      {isAdding && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium">
          マップをクリックしてピンを打つ
        </div>
      )}
      <MapContainer
        center={[36.2, 138.0]}
        zoom={6}
        className="w-full h-full"
        ref={mapRef}
        whenReady={() => setMapReady(true)}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onMapClick={onMapClick} isAdding={isAdding} />
        {locations.map(loc => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={iconCache[loc.category]}
            eventHandlers={{
              click: () => onSelectLocation(loc),
            }}
          >
            <Popup>
              <div className="min-w-[180px]">
                <div className="flex items-center gap-1.5 mb-1">
                  <span>{CATEGORY_CONFIG[loc.category].emoji}</span>
                  <strong className="text-sm">{loc.name}</strong>
                </div>
                <p className="text-xs text-gray-600 mb-1.5 whitespace-pre-wrap">{loc.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span
                    className="px-1.5 py-0.5 rounded text-white text-[10px]"
                    style={{ background: CATEGORY_CONFIG[loc.category].color }}
                  >
                    {CATEGORY_CONFIG[loc.category].label}
                  </span>
                  {loc.visitedDate && <span>{loc.visitedDate}</span>}
                </div>
                {loc.articleUrl && (
                  <a
                    href={loc.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline mt-1 block"
                  >
                    記事を見る
                  </a>
                )}
                <button
                  onClick={() => onDeleteLocation(loc.id)}
                  className="mt-2 text-xs text-red-500 hover:text-red-700"
                >
                  削除
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default MapView
