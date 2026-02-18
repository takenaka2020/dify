'use client'

import type { FC } from 'react'
import { useState } from 'react'
import type { FavoriteLocation, LocationCategory } from './types'
import { CATEGORY_CONFIG } from './types'

interface LocationFormProps {
  lat: number
  lng: number
  onSubmit: (location: FavoriteLocation) => void
  onCancel: () => void
}

const LocationForm: FC<LocationFormProps> = ({ lat, lng, onSubmit, onCancel }) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<LocationCategory>('other')
  const [visitedDate, setVisitedDate] = useState('')
  const [articleUrl, setArticleUrl] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim())
      return

    onSubmit({
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      category,
      lat,
      lng,
      visitedDate: visitedDate || undefined,
      articleUrl: articleUrl.trim() || undefined,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4"
      >
        <h2 className="text-lg font-bold mb-4">お気に入りの場所を追加</h2>

        <div className="text-xs text-gray-400 mb-3">
          緯度: {lat.toFixed(5)} / 経度: {lng.toFixed(5)}
        </div>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-700">場所の名前 *</span>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="例: 上高地"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            autoFocus
          />
        </label>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-700">カテゴリ</span>
          <div className="grid grid-cols-4 gap-1.5 mt-1">
            {(Object.keys(CATEGORY_CONFIG) as LocationCategory[]).map(key => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border text-xs transition-colors ${
                  category === key
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className="text-base">{CATEGORY_CONFIG[key].emoji}</span>
                <span className="leading-tight">{CATEGORY_CONFIG[key].label}</span>
              </button>
            ))}
          </div>
        </label>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-700">メモ</span>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="ランドネで紹介されていたスポット..."
            rows={3}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
          />
        </label>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-700">訪問日</span>
          <input
            type="date"
            value={visitedDate}
            onChange={e => setVisitedDate(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </label>

        <label className="block mb-4">
          <span className="text-sm font-medium text-gray-700">記事URL</span>
          <input
            type="url"
            value={articleUrl}
            onChange={e => setArticleUrl(e.target.value)}
            placeholder="https://..."
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </label>

        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            キャンセル
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            追加する
          </button>
        </div>
      </form>
    </div>
  )
}

export default LocationForm
