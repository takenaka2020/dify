export type LocationCategory =
  | 'mountain'
  | 'camp'
  | 'trail'
  | 'hotspring'
  | 'cafe'
  | 'viewpoint'
  | 'other'

export interface FavoriteLocation {
  id: string
  name: string
  description: string
  category: LocationCategory
  lat: number
  lng: number
  visitedDate?: string
  articleUrl?: string
  createdAt: string
}

export const CATEGORY_CONFIG: Record<LocationCategory, { label: string; color: string; emoji: string }> = {
  mountain: { label: '山', color: '#16a34a', emoji: '⛰️' },
  camp: { label: 'キャンプ場', color: '#ea580c', emoji: '🏕️' },
  trail: { label: 'トレイル', color: '#7c3aed', emoji: '🥾' },
  hotspring: { label: '温泉', color: '#dc2626', emoji: '♨️' },
  cafe: { label: 'カフェ・食事処', color: '#ca8a04', emoji: '☕' },
  viewpoint: { label: '絶景スポット', color: '#0284c7', emoji: '📸' },
  other: { label: 'その他', color: '#6b7280', emoji: '📍' },
}
