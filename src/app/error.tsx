"use client"

'use client'
import { useEffect } from 'react'

interface ErrorProps {
  error: Error
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <h1 className="text-4xl font-serif text-primary mb-4">Something went wrong!</h1>
      <p className="mb-6 text-center max-w-md">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-primary text-white rounded hover:bg-red-700 transition"
      >
        Try Again
      </button>
    </div>
  )
}
