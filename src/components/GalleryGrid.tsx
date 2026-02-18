"use client"
import Image from 'next/image'

interface GalleryGridProps {
  images: string[]
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((src, i) => (
        <div key={src} className="relative w-full aspect-[4/3] rounded overflow-hidden shadow-md">
          <Image
            src={src}
            alt={`Gallery Image ${i + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={i < 3} // preload first 3 images
          />
        </div>
      ))}
    </div>
  )
}
