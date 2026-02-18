'use client'

import type { FC } from 'react'
import { useMemo, useState } from 'react'
import type { FavoriteLocation, LocationCategory } from './types'
import { CATEGORY_CONFIG } from './types'

interface LocationSidebarProps {
  locations: FavoriteLocation[]
  selectedLocationId?: string
  onSelectLocation: (location: FavoriteLocation) => void
  onDeleteLocation: (id: string) => void
  isAdding: boolean
  onToggleAdding: () => void
}

const LocationSidebar: FC<LocationSidebarProps> = ({
  locations,
  selectedLocationId,
  onSelectLocation,
  onDeleteLocation,
  isAdding,
  onToggleAdding,
}) => {
  const [filterCategory, setFilterCategory] = useState<LocationCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    return locations.filter((loc) => {
      if (filterCategory !== 'all' && loc.category !== filterCategory)
        return false
      if (searchQuery && !loc.name.includes(searchQuery) && !loc.description.includes(searchQuery))
        return false
      return true
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [locations, filterCategory, searchQuery])

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-base font-bold text-gray-900">ランドネ お気に入りマップ</h1>
            <p className="text-xs text-gray-400 mt-0.5">{locations.length} 件の場所</p>
          </div>
        </div>

        <button
          onClick={onToggleAdding}
          className={`w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            isAdding
              ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isAdding ? 'ピン打ちをキャンセル' : '+ 新しい場所を追加'}
        </button>
      </div>

      {/* Search & Filter */}
      <div className="px-4 py-3 border-b border-gray-100 space-y-2">
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="場所を検索..."
          className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
        />
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-2 py-0.5 rounded text-xs transition-colors ${
              filterCategory === 'all'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            すべて
          </button>
          {(Object.keys(CATEGORY_CONFIG) as LocationCategory[]).map(key => (
            <button
              key={key}
              onClick={() => setFilterCategory(key)}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${
                filterCategory === key
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={filterCategory === key ? { background: CATEGORY_CONFIG[key].color } : undefined}
            >
              {CATEGORY_CONFIG[key].emoji} {CATEGORY_CONFIG[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Location List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0
          ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <span className="text-4xl mb-2">🗺️</span>
              <p className="text-sm text-gray-500">
                {locations.length === 0
                  ? 'まだ場所が追加されていません。\n「+ 新しい場所を追加」から\nマップにピンを打ちましょう！'
                  : '条件に一致する場所がありません'}
              </p>
            </div>
          )
          : (
            <ul>
              {filtered.map(loc => (
                <li
                  key={loc.id}
                  onClick={() => onSelectLocation(loc)}
                  className={`px-4 py-3 border-b border-gray-50 cursor-pointer transition-colors hover:bg-blue-50 ${
                    selectedLocationId === loc.id ? 'bg-blue-50 border-l-2 border-l-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg shrink-0">{CATEGORY_CONFIG[loc.category].emoji}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{loc.name}</p>
                        {loc.description && (
                          <p className="text-xs text-gray-500 truncate mt-0.5">{loc.description}</p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteLocation(loc.id)
                      }}
                      className="text-gray-300 hover:text-red-500 transition-colors shrink-0 ml-2"
                      title="削除"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className="px-1.5 py-0.5 rounded text-white text-[10px]"
                      style={{ background: CATEGORY_CONFIG[loc.category].color }}
                    >
                      {CATEGORY_CONFIG[loc.category].label}
                    </span>
                    {loc.visitedDate && (
                      <span className="text-[10px] text-gray-400">{loc.visitedDate}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )
        }
      </div>
    </div>
  )
}

export default LocationSidebar
