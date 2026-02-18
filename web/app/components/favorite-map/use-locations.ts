import { useCallback, useEffect, useState } from 'react'
import type { FavoriteLocation } from './types'

const STORAGE_KEY = 'randonne-favorite-locations'

function loadLocations(): FavoriteLocation[] {
  if (typeof window === 'undefined')
    return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  }
  catch {
    return []
  }
}

function saveLocations(locations: FavoriteLocation[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(locations))
}

export function useLocations() {
  const [locations, setLocations] = useState<FavoriteLocation[]>([])

  useEffect(() => {
    setLocations(loadLocations())
  }, [])

  const addLocation = useCallback((location: FavoriteLocation) => {
    setLocations((prev) => {
      const next = [...prev, location]
      saveLocations(next)
      return next
    })
  }, [])

  const updateLocation = useCallback((id: string, updates: Partial<FavoriteLocation>) => {
    setLocations((prev) => {
      const next = prev.map(loc => loc.id === id ? { ...loc, ...updates } : loc)
      saveLocations(next)
      return next
    })
  }, [])

  const deleteLocation = useCallback((id: string) => {
    setLocations((prev) => {
      const next = prev.filter(loc => loc.id !== id)
      saveLocations(next)
      return next
    })
  }, [])

  return { locations, addLocation, updateLocation, deleteLocation }
}
