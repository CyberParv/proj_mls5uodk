"use client"
import { Review } from '@/types'

interface ReviewCardProps {
  review: Review
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          fill={i < count ? 'currentColor' : 'none'}
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l2.15 6.62h6.952c.969 0 1.371 1.24.588 1.81l-5.628 4.093 2.15 6.62c.3.92-.756 1.68-1.54 1.11L12 18.354l-5.631 4.106c-.783.57-1.838-.19-1.54-1.11l2.15-6.62-5.628-4.093c-.782-.57-.38-1.81.588-1.81h6.951l2.152-6.62z"
          />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="border border-gray-300 rounded p-4 shadow-sm bg-white">
      <header className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg text-primary">{review.name}</h3>
        <Stars count={review.rating} />
      </header>
      <p className="text-gray-700">"{review.comment}"</p>
    </article>
  )
}
