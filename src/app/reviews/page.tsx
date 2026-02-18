"use client"
import ReviewCard from '@/components/ReviewCard'
import { Review } from '@/types'
import { useState } from 'react'

const reviewsData: Review[] = [
  {
    id: 'r1',
    name: 'Emma R.',
    rating: 5,
    comment: 'Amazing pasta and fantastic service! Highly recommend.'
  },
  {
    id: 'r2',
    name: 'Liam K.',
    rating: 4,
    comment: 'Great atmosphere and delicious tiramisu.'
  },
  {
    id: 'r3',
    name: 'Sophia M.',
    rating: 5,
    comment: 'Authentic flavors that brought me straight to Italy!'
  }
]

export default function ReviewsPage() {
  const [reviews] = useState(reviewsData)

  return (
    <section className="px-6 py-12 max-w-3xl mx-auto">
      <h1 className="text-4xl font-serif mb-8 text-primary">Customer Reviews</h1>
      <div className="space-y-6">
        {reviews.map(review => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  )
}
