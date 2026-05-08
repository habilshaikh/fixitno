import React from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ rating, size = 14 }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.round(rating) ? '#fbbf24' : 'none'}
          className={i <= Math.round(rating) ? 'star-filled' : 'star-empty'}
        />
      ))}
    </span>
  )
}
