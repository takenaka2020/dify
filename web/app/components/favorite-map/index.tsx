'use client'

import { useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import type { FavoriteLocation } from './types'
import { useLocations } from './use-locations'
import LocationForm from './location-form'
import LocationSidebar from './location-sidebar'

const MapView = dynamic(() => import('./map-view'), { ssr: false })

const FavoriteMapApp = () => {
  const { locations, addLocation, deleteLocation } = useLocations()
  const [isAdding, setIsAdding] = useState(false)
  const [pendingPin, setPendingPin] = useState<{ lat: number; lng: number } | null>(null)
  const [selectedLocationId, setSelectedLocationId] = useState<string>()

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setPendingPin({ lat, lng })
    setIsAdding(false)
  }, [])

  const handleFormSubmit = useCallback((location: FavoriteLocation) => {
    addLocation(location)
    setPendingPin(null)
    setSelectedLocationId(location.id)
  }, [addLocation])

  const handleFormCancel = useCallback(() => {
    setPendingPin(null)
  }, [])

  const handleSelectLocation = useCallback((loc: FavoriteLocation) => {
    setSelectedLocationId(loc.id)
  }, [])

  const handleDeleteLocation = useCallback((id: string) => {
    if (window.confirm('この場所を削除しますか？'))
      deleteLocation(id)
    if (selectedLocationId === id)
      setSelectedLocationId(undefined)
  }, [deleteLocation, selectedLocationId])

  const handleToggleAdding = useCallback(() => {
    setIsAdding(prev => !prev)
  }, [])

  return (
    <div className="flex h-[calc(100vh-56px)] w-full">
      <LocationSidebar
        locations={locations}
        selectedLocationId={selectedLocationId}
        onSelectLocation={handleSelectLocation}
        onDeleteLocation={handleDeleteLocation}
        isAdding={isAdding}
        onToggleAdding={handleToggleAdding}
      />
      <div className="flex-1 relative">
        <MapView
          locations={locations}
          isAdding={isAdding}
          onMapClick={handleMapClick}
          onSelectLocation={handleSelectLocation}
          selectedLocationId={selectedLocationId}
          onDeleteLocation={handleDeleteLocation}
        />
      </div>
      {pendingPin && (
        <LocationForm
          lat={pendingPin.lat}
          lng={pendingPin.lng}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  )
}

export default FavoriteMapApp
