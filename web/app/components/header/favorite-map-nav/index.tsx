'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import classNames from 'classnames'

type FavoriteMapNavProps = {
  className?: string
}

const FavoriteMapNav = ({
  className,
}: FavoriteMapNavProps) => {
  const selectedSegment = useSelectedLayoutSegment()
  const actived = selectedSegment === 'favorite-map'

  return (
    <Link href="/favorite-map" className={classNames(
      className, 'group',
      actived && 'bg-white shadow-md',
      actived ? 'text-primary-600' : 'text-gray-500 hover:bg-gray-200',
    )}>
      <svg className="mr-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      マップ
    </Link>
  )
}

export default FavoriteMapNav
