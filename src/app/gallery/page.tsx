"use client"
import GalleryGrid from '@/components/GalleryGrid'

const images = [
  '/gallery/dish1.jpg',
  '/gallery/dish2.jpg',
  '/gallery/interior1.jpg',
  '/gallery/interior2.jpg',
  '/gallery/dish3.jpg',
  '/gallery/dish4.jpg'
]

export default function GalleryPage() {
  return (
    <section className="px-6 py-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-serif mb-8 text-primary">Gallery</h1>
      <GalleryGrid images={images} />
    </section>
  )
}
